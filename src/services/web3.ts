import { ethers } from 'ethers';

// Contract ABI for the freelance platform smart contract
const CONTRACT_ABI = [
  // Events
  "event JobCreated(uint256 indexed jobId, address indexed client, uint256 budget, string title)",
  "event JobAccepted(uint256 indexed jobId, address indexed freelancer)",
  "event JobCompleted(uint256 indexed jobId)",
  "event PaymentReleased(uint256 indexed jobId, address indexed freelancer, uint256 amount)",
  "event RatingSubmitted(uint256 indexed jobId, address indexed rater, uint8 rating)",
  
  // Functions
  "function createJob(string memory title, string memory description, uint256 budget) external returns (uint256)",
  "function acceptJob(uint256 jobId) external",
  "function completeJob(uint256 jobId) external",
  "function releasePayment(uint256 jobId) external",
  "function submitRating(uint256 jobId, uint8 rating, string memory comment) external",
  "function getJob(uint256 jobId) external view returns (address client, address freelancer, uint256 budget, bool isCompleted, bool isPaid)",
  "function getJobCount() external view returns (uint256)",
  "function getJobsByUser(address user) external view returns (uint256[] memory)",
  "function getRating(uint256 jobId, address user) external view returns (uint8 rating, string memory comment)",
];

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

class Web3Service {
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;
  private contract: ethers.Contract | null = null;

  async connect() {
    try {
      if (typeof window.ethereum === 'undefined') {
        throw new Error('MetaMask is not installed');
      }

      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, this.signer);

      return true;
    } catch (error) {
      console.error('Failed to connect to Web3:', error);
      return false;
    }
  }

  async getAccount() {
    if (!this.signer) {
      throw new Error('Not connected to Web3');
    }
    return await this.signer.getAddress();
  }

  async createJob(title: string, description: string, budget: number) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const budgetWei = ethers.parseEther(budget.toString());
    const tx = await this.contract.createJob(title, description, budgetWei);
    const receipt = await tx.wait();
    
    // Find the JobCreated event
    const event = receipt.logs.find((log: any) => 
      log.fragment?.name === 'JobCreated'
    );
    
    if (event) {
      return event.args[0]; // jobId
    }
    
    throw new Error('Job creation failed');
  }

  async acceptJob(jobId: number) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.acceptJob(jobId);
    await tx.wait();
  }

  async completeJob(jobId: number) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.completeJob(jobId);
    await tx.wait();
  }

  async releasePayment(jobId: number) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.releasePayment(jobId);
    await tx.wait();
  }

  async submitRating(jobId: number, rating: number, comment: string) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.submitRating(jobId, rating, comment);
    await tx.wait();
  }

  async getJob(jobId: number) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.getJob(jobId);
  }

  async getJobCount() {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.getJobCount();
  }

  async getJobsByUser(userAddress: string) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.getJobsByUser(userAddress);
  }

  async getRating(jobId: number, userAddress: string) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.getRating(jobId, userAddress);
  }

  async getBalance(address: string) {
    if (!this.provider) {
      throw new Error('Provider not initialized');
    }

    const balance = await this.provider.getBalance(address);
    return ethers.formatEther(balance);
  }

  // Listen to contract events
  onJobCreated(callback: (jobId: number, client: string, budget: string, title: string) => void) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    this.contract.on('JobCreated', callback);
  }

  onJobAccepted(callback: (jobId: number, freelancer: string) => void) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    this.contract.on('JobAccepted', callback);
  }

  onPaymentReleased(callback: (jobId: number, freelancer: string, amount: string) => void) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    this.contract.on('PaymentReleased', callback);
  }

  // Remove event listeners
  removeAllListeners() {
    if (this.contract) {
      this.contract.removeAllListeners();
    }
  }
}

export const web3Service = new Web3Service();
export default web3Service;