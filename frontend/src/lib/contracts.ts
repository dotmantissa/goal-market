import { createPublicClient, http } from 'viem';
import { defineChain } from 'viem';
import { CONTRACT_CORE } from './constants';
import abi from './abi.js';

export const xlayerTestnet = defineChain({
  id: 195,
  name: 'X Layer Testnet',
  network: 'xlayer-testnet',
  nativeCurrency: { name: 'OKB', symbol: 'OKB', decimals: 18 },
  rpcUrls: { default: { http: ['https://testrpc.xlayer.tech'] } },
  blockExplorers: { default: { name: 'OKLink', url: 'https://www.oklink.com/xlayer-test' } }
});

export const publicClient = createPublicClient({
  chain: xlayerTestnet,
  transport: http()
});

export const coreContract = {
  address: CONTRACT_CORE as `0x${string}`,
  abi
};
