import { Octokit } from '@octokit/rest';
import type { FAQData, GitHubConfig } from '../types/faq';

class GitHubService {
  private octokit: Octokit;
  private config: GitHubConfig;

  constructor() {
    this.config = {
      owner: import.meta.env.VITE_GITHUB_OWNER || '',
      repo: import.meta.env.VITE_GITHUB_REPO || '',
      branch: import.meta.env.VITE_GITHUB_BRANCH || 'main',
      filePath: import.meta.env.VITE_GITHUB_FILE_PATH || 'faq-data.json',
    };

    this.octokit = new Octokit({
      auth: import.meta.env.VITE_GITHUB_TOKEN,
    });
  }

  async getFAQData(): Promise<FAQData> {
    try {
      const response = await this.octokit.repos.getContent({
        owner: this.config.owner,
        repo: this.config.repo,
        path: this.config.filePath,
        ref: this.config.branch,
      });

      if ('content' in response.data) {
        const content = atob(response.data.content);
        return JSON.parse(content);
      }

      throw new Error('Unable to fetch FAQ data from GitHub');
    } catch (error) {
      console.error('Error fetching FAQ data:', error);
      // Return default data if GitHub fetch fails
      return {
        faqs: [],
        categories: [],
        lastUpdated: new Date().toISOString(),
        version: '1.0.0',
      };
    }
  }

  async createPullRequest(
    faqData: FAQData,
    commitMessage: string,
    prTitle: string,
    prBody: string,
    userEmail: string
  ): Promise<string> {
    try {
      // Create a new branch
      const branchName = `faq-update-${Date.now()}`;
      
      // Get the latest commit SHA from the base branch
      const baseRef = await this.octokit.git.getRef({
        owner: this.config.owner,
        repo: this.config.repo,
        ref: `heads/${this.config.branch}`,
      });

      // Create new branch
      await this.octokit.git.createRef({
        owner: this.config.owner,
        repo: this.config.repo,
        ref: `refs/heads/${branchName}`,
        sha: baseRef.data.object.sha,
      });

      // Get current file to get its SHA
      let fileSha: string | undefined;
      try {
        const currentFile = await this.octokit.repos.getContent({
          owner: this.config.owner,
          repo: this.config.repo,
          path: this.config.filePath,
          ref: branchName,
        });

        if ('sha' in currentFile.data) {
          fileSha = currentFile.data.sha;
        }
      } catch {
        // File doesn't exist, that's okay
        console.log('File does not exist, will create new file');
      }

      // Update FAQ data with timestamp
      const updatedFAQData = {
        ...faqData,
        lastUpdated: new Date().toISOString(),
      };

      // Create or update the file
      await this.octokit.repos.createOrUpdateFileContents({
        owner: this.config.owner,
        repo: this.config.repo,
        path: this.config.filePath,
        message: commitMessage,
        content: btoa(JSON.stringify(updatedFAQData, null, 2)),
        branch: branchName,
        sha: fileSha,
        committer: {
          name: 'FAQ Admin',
          email: userEmail,
        },
        author: {
          name: 'FAQ Admin',
          email: userEmail,
        },
      });

      // Create pull request
      const pr = await this.octokit.pulls.create({
        owner: this.config.owner,
        repo: this.config.repo,
        title: prTitle,
        head: branchName,
        base: this.config.branch,
        body: prBody,
      });

      return pr.data.html_url;
    } catch (error) {
      console.error('Error creating pull request:', error);
      throw new Error('Failed to create pull request');
    }
  }

  async validateConfig(): Promise<boolean> {
    try {
      // Check if we can access the repository
      await this.octokit.repos.get({
        owner: this.config.owner,
        repo: this.config.repo,
      });
      return true;
    } catch (error) {
      console.error('GitHub configuration validation failed:', error);
      return false;
    }
  }

  getConfig(): GitHubConfig {
    return { ...this.config };
  }
}

export const githubService = new GitHubService();
