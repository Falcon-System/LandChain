import { BlockFrostAPI } from '@blockfrost/blockfrost-js';

const projectId = import.meta.env.VITE_BLOCKFROST_PROJECT_ID;
export const blockfrost = new BlockFrostAPI({
  projectId,
  network: 'preprod', // Using Cardano testnet
});