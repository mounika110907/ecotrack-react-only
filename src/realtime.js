export const channel = new BroadcastChannel("ecotrack");

export function broadcast(type, payload){
  channel.postMessage({ type, payload });
}