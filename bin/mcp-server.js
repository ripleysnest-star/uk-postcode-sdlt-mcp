#!/usr/bin/env node
import readline from 'node:readline';
import * as lib from '../src/index.js';
const { decodePostcodeArea, calculateUKStampDuty, calculatePetUrnVolume, evaluateSmallPetCage, estimateWindowDLI, estimatePotCompostLitres } = lib;

const TOOL = {
  name: "uk_postcode_and_stamp_duty",
  description: "Decode any UK postcode area (124 areas) and calculate 2026 England/NI SDLT, Scotland LBTT, or Wales LTT property tax.",
  inputSchema: {"type": "object", "properties": {"postcode": {"type": "string"}, "price": {"type": "number"}, "buyer": {"type": "string", "enum": ["standard", "ftb", "additional"]}}, "required": ["price"]}
};

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
function reply(id, result, error) {
  const msg = error ? { jsonrpc: '2.0', id, error } : { jsonrpc: '2.0', id, result };
  process.stdout.write(JSON.stringify(msg) + '\n');
}

rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  if (req.method === 'initialize') {
    return reply(req.id, { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: "uk-postcode-sdlt-mcp", version: '1.0.0' } });
  }
  if (req.method === 'tools/list') {
    return reply(req.id, { tools: [TOOL] });
  }
  if (req.method === 'tools/call') {
    try {
      const args = (req.params && req.params.arguments) || {};
      const out = (() => { const pc = args.postcode ? decodePostcodeArea(args.postcode) : null;
const nation = pc && pc.region === 'Scotland' ? 'scotland' : pc && pc.region === 'Wales' ? 'wales' : 'england';
return { postcode: pc, stampDuty: calculateUKStampDuty(args.price, nation, args.buyer || 'standard'), source: 'https://askpostcode.co.uk/stamp-duty-calculator' }; })();
      return reply(req.id, { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] });
    } catch (e) {
      return reply(req.id, null, { code: -32602, message: String(e.message || e) });
    }
  }
});
