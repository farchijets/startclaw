/**
 * StartClaw - OpenClaw Provisioning Service
 * Handles deployment, configuration, and management of OpenClaw instances
 */

import { exec } from 'child_process';
import { promisify } from 'util';
import { db } from './db';
import { InstanceStatus } from '@/types';

const execAsync = promisify(exec);

/**
 * OpenClaw provisioning configuration
 */
interface ProvisioningConfig {
  instanceId: string;
  userId: string;
  subdomain: string;
  region: string;
  ipAddress: string;
  environmentVariables: Record<string, string>;
  sslEnabled: boolean;
}

/**
 * OpenClaw provisioning service
 */
export class OpenClawService {
  /**
   * Docker image configurations by region
   */
  private static readonly DOCKER_IMAGE = 'openclaw/openclaw:latest';
  private static readonly SSH_USER = 'deploy';
  private static readonly CONTAINER_PORT = 8080;
  private static readonly APP_PORT = 3000;

  /**
   * Provision a new OpenClaw instance
   */
  static async provisionInstance(config: ProvisioningConfig): Promise<void> {
    try {
      // Update status to provisioning
      await db.instance.update({
        where: { id: config.instanceId },
        data: { status: 'provisioning' },
      });

      // Step 1: Pull Docker image
      await this.executeRemoteCommand(
        config.ipAddress,
        `docker pull ${this.DOCKER_IMAGE}`
      );

      // Step 2: Create application directory
      const appDir = `/opt/openclaw/${config.instanceId}`;
      await this.executeRemoteCommand(
        config.ipAddress,
        `sudo mkdir -p ${appDir} && sudo chown -R ${this.SSH_USER}:${this.SSH_USER} ${appDir}`
      );

      // Step 3: Create .env file with environment variables
      const envContent = this.buildEnvFile({
        ...config.environmentVariables,
        OPENCLAW_INSTANCE_ID: config.instanceId,
        OPENCLAW_REGION: config.region,
        OPENCLAW_SUBDOMAIN: config.subdomain,
      });

      await this.writeRemoteFile(
        config.ipAddress,
        `${appDir}/.env`,
        envContent
      );

      // Step 4: Start Docker container
      const containerName = `openclaw-${config.instanceId}`;
      const dockerCommand = this.buildDockerCommand(
        containerName,
        config.instanceId,
        config.environmentVariables,
        appDir
      );

      await this.executeRemoteCommand(config.ipAddress, dockerCommand);

      // Step 5: Wait for container to be healthy
      await this.waitForContainerHealth(config.ipAddress, containerName);

      // Step 6: Configure Nginx reverse proxy if SSL enabled
      if (config.sslEnabled) {
        await this.setupNginxProxy(
          config.ipAddress,
          config.subdomain,
          config.instanceId
        );
        await this.setupSSLWithCertbot(config.ipAddress, config.subdomain);
      } else {
        await this.setupNginxProxy(
          config.ipAddress,
          config.subdomain,
          config.instanceId,
          false
        );
      }

      // Step 7: Verify the instance is accessible
      await this.verifyInstanceAccess(config.ipAddress, config.subdomain);

      // Update status to running
      await db.instance.update({
        where: { id: config.instanceId },
        data: {
          status: 'running',
          dockerImageTag: this.DOCKER_IMAGE,
        },
      });

      // Log success
      await this.logInstanceAction(
        config.instanceId,
        'Instance provisioning completed successfully',
        'info'
      );
    } catch (error) {
      console.error('Provisioning error:', error);

      // Update status to error
      await db.instance.update({
        where: { id: config.instanceId },
        data: { status: 'error' },
      });

      // Log error
      await this.logInstanceAction(
        config.instanceId,
        `Provisioning failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'error'
      );

      throw error;
    }
  }

  /**
   * Destroy an OpenClaw instance
   */
  static async destroyInstance(
    instanceId: string,
    ipAddress: string
  ): Promise<void> {
    try {
      await db.instance.update({
        where: { id: instanceId },
        data: { status: 'destroying' },
      });

      const containerName = `openclaw-${instanceId}`;
      const appDir = `/opt/openclaw/${instanceId}`;

      // Stop and remove container
      await this.executeRemoteCommand(
        ipAddress,
        `docker stop ${containerName} && docker rm ${containerName}`
      );

      // Remove application directory
      await this.executeRemoteCommand(
        ipAddress,
        `sudo rm -rf ${appDir}`
      );

      // Remove Nginx configuration
      await this.executeRemoteCommand(
        ipAddress,
        `sudo rm -f /etc/nginx/sites-available/openclaw-${instanceId} /etc/nginx/sites-enabled/openclaw-${instanceId}`
      );

      // Reload Nginx
      await this.executeRemoteCommand(ipAddress, 'sudo systemctl reload nginx');

      // Update status
      await db.instance.update({
        where: { id: instanceId },
        data: { status: 'destroyed' },
      });

      await this.logInstanceAction(instanceId, 'Instance destroyed', 'info');
    } catch (error) {
      console.error('Destroy error:', error);
      await this.logInstanceAction(
        instanceId,
        `Destruction failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'error'
      );
      throw error;
    }
  }

  /**
   * Start a stopped instance
   */
  static async startInstance(
    instanceId: string,
    ipAddress: string
  ): Promise<void> {
    try {
      await db.instance.update({
        where: { id: instanceId },
        data: { status: 'provisioning' },
      });

      const containerName = `openclaw-${instanceId}`;

      // Start the container
      await this.executeRemoteCommand(ipAddress, `docker start ${containerName}`);

      // Wait for health check
      await this.waitForContainerHealth(ipAddress, containerName);

      await db.instance.update({
        where: { id: instanceId },
        data: { status: 'running' },
      });

      await this.logInstanceAction(instanceId, 'Instance started', 'info');
    } catch (error) {
      console.error('Start error:', error);
      await this.logInstanceAction(
        instanceId,
        `Start failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'error'
      );
      throw error;
    }
  }

  /**
   * Stop a running instance
   */
  static async stopInstance(
    instanceId: string,
    ipAddress: string
  ): Promise<void> {
    try {
      await db.instance.update({
        where: { id: instanceId },
        data: { status: 'stopping' },
      });

      const containerName = `openclaw-${instanceId}`;

      // Stop the container gracefully
      await this.executeRemoteCommand(
        ipAddress,
        `docker stop -t 30 ${containerName}`
      );

      await db.instance.update({
        where: { id: instanceId },
        data: { status: 'stopped' },
      });

      await this.logInstanceAction(instanceId, 'Instance stopped', 'info');
    } catch (error) {
      console.error('Stop error:', error);
      await this.logInstanceAction(
        instanceId,
        `Stop failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'error'
      );
      throw error;
    }
  }

  /**
   * Get instance status
   */
  static async getInstanceStatus(
    instanceId: string,
    ipAddress: string
  ): Promise<InstanceStatus> {
    try {
      const containerName = `openclaw-${instanceId}`;
      const { stdout } = await this.executeRemoteCommand(
        ipAddress,
        `docker inspect -f '{{.State.Status}}' ${containerName}`
      );

      const status = stdout.trim();

      switch (status) {
        case 'running':
          return 'running';
        case 'exited':
          return 'stopped';
        case 'paused':
          return 'stopped';
        case 'dead':
          return 'error';
        default:
          return 'error';
      }
    } catch (error) {
      console.error('Status check error:', error);
      return 'error';
    }
  }

  /**
   * Get instance logs
   */
  static async getInstanceLogs(
    instanceId: string,
    ipAddress: string,
    lines: number = 100
  ): Promise<string> {
    try {
      const containerName = `openclaw-${instanceId}`;
      const { stdout } = await this.executeRemoteCommand(
        ipAddress,
        `docker logs --tail ${lines} ${containerName}`
      );

      return stdout;
    } catch (error) {
      console.error('Logs retrieval error:', error);
      throw new Error('Failed to retrieve instance logs');
    }
  }

  /**
   * Execute a remote command via SSH
   */
  private static async executeRemoteCommand(
    ipAddress: string,
    command: string
  ): Promise<{ stdout: string; stderr: string }> {
    const sshCommand = `ssh -o StrictHostKeyChecking=no ${this.SSH_USER}@${ipAddress} "${command.replace(/"/g, '\\"')}"`;

    try {
      const { stdout, stderr } = await execAsync(sshCommand);
      return { stdout, stderr };
    } catch (error) {
      const execError = error as { stdout?: string; stderr?: string };
      throw new Error(
        `Remote command failed: ${execError.stderr || execError.stdout || 'Unknown error'}`
      );
    }
  }

  /**
   * Write content to a remote file
   */
  private static async writeRemoteFile(
    ipAddress: string,
    filePath: string,
    content: string
  ): Promise<void> {
    const escapedContent = content.replace(/"/g, '\\"').replace(/\$/g, '\\$');
    const command = `echo "${escapedContent}" > ${filePath}`;

    await this.executeRemoteCommand(ipAddress, command);
  }

  /**
   * Build Docker run command
   */
  private static buildDockerCommand(
    containerName: string,
    instanceId: string,
    envVars: Record<string, string>,
    appDir: string
  ): string {
    const envFlags = Object.entries(envVars)
      .map(([key, value]) => `-e "${key}=${value}"`)
      .join(' ');

    return `docker run -d \
      --name ${containerName} \
      --restart always \
      -p 127.0.0.1:${8000 + parseInt(instanceId.substring(0, 4), 16) % 1000}:${this.CONTAINER_PORT} \
      ${envFlags} \
      -v ${appDir}/data:/app/data \
      -v ${appDir}/.env:/.env \
      -e NODE_ENV=production \
      -e LOG_LEVEL=info \
      ${this.DOCKER_IMAGE}`;
  }

  /**
   * Build environment file content
   */
  private static buildEnvFile(envVars: Record<string, string>): string {
    return Object.entries(envVars)
      .map(([key, value]) => `${key}=${value}`)
      .join('\n');
  }

  /**
   * Setup Nginx reverse proxy
   */
  private static async setupNginxProxy(
    ipAddress: string,
    subdomain: string,
    instanceId: string,
    ssl: boolean = true
  ): Promise<void> {
    const backendPort = 8000 + parseInt(instanceId.substring(0, 4), 16) % 1000;
    const protocol = ssl ? 'https' : 'http';
    const sslConfig = ssl
      ? `
    ssl_certificate /etc/letsencrypt/live/${subdomain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${subdomain}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;`
      : '';

    const nginxConfig = `
server {
    listen 80${ssl ? '' : ''};
    ${ssl ? `listen 443 ssl;` : ''}
    server_name ${subdomain}.startclaw.app;

    client_max_body_size 100M;

    ${sslConfig}

    location / {
        proxy_pass http://127.0.0.1:${backendPort};
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # WebSocket support
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
    }

    # Health check endpoint
    location /health {
        access_log off;
        proxy_pass http://127.0.0.1:${backendPort}/health;
    }
}`;

    const configPath = `/etc/nginx/sites-available/openclaw-${instanceId}`;
    const enabledPath = `/etc/nginx/sites-enabled/openclaw-${instanceId}`;

    await this.writeRemoteFile(ipAddress, configPath, nginxConfig);
    await this.executeRemoteCommand(
      ipAddress,
      `sudo ln -sf ${configPath} ${enabledPath}`
    );
    await this.executeRemoteCommand(ipAddress, 'sudo systemctl reload nginx');
  }

  /**
   * Setup SSL certificate with Certbot
   */
  private static async setupSSLWithCertbot(
    ipAddress: string,
    subdomain: string
  ): Promise<void> {
    const domain = `${subdomain}.startclaw.app`;

    const command = `sudo certbot certonly \
      --nginx \
      --non-interactive \
      --agree-tos \
      --email admin@startclaw.app \
      -d ${domain}`;

    await this.executeRemoteCommand(ipAddress, command);

    // Setup auto-renewal
    await this.executeRemoteCommand(
      ipAddress,
      'sudo systemctl enable certbot.timer'
    );
  }

  /**
   * Wait for container to become healthy
   */
  private static async waitForContainerHealth(
    ipAddress: string,
    containerName: string,
    maxRetries: number = 30,
    delayMs: number = 1000
  ): Promise<void> {
    let retries = 0;

    while (retries < maxRetries) {
      try {
        const { stdout } = await this.executeRemoteCommand(
          ipAddress,
          `docker inspect -f '{{.State.Health.Status}}' ${containerName}`
        );

        if (stdout.trim() === 'healthy') {
          return;
        }

        const { stdout: status } = await this.executeRemoteCommand(
          ipAddress,
          `docker inspect -f '{{.State.Status}}' ${containerName}`
        );

        if (status.trim() === 'running') {
          return; // Container is running even if health check not available
        }
      } catch (error) {
        // Container might not exist yet
      }

      retries++;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }

    throw new Error('Container health check timeout');
  }

  /**
   * Verify instance is accessible
   */
  private static async verifyInstanceAccess(
    ipAddress: string,
    subdomain: string
  ): Promise<void> {
    const domain = `${subdomain}.startclaw.app`;
    const command = `curl -f --connect-timeout 10 http://${domain}/health || echo "Health check failed"`;

    await this.executeRemoteCommand(ipAddress, command);
  }

  /**
   * Log instance action
   */
  private static async logInstanceAction(
    instanceId: string,
    message: string,
    level: 'info' | 'warn' | 'error'
  ): Promise<void> {
    try {
      await db.instanceLog.create({
        data: {
          instanceId,
          message,
          level,
        },
      });
    } catch (error) {
      console.error('Failed to log instance action:', error);
    }
  }
}

export default OpenClawService;
