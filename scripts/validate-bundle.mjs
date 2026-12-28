#!/usr/bin/env node
// Automated CI & pre-release validator for Wayaroo Antigravity Plugin + Gemini CLI Extension.
// Plain Node ESM, zero npm dependencies.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const EXPECTED_TOOLS = [
  'find_toilets',
  'cheapest_fuel',
  'weather_now',
  'search_places',
  'plan_trip',
  'earthquakes_nearby',
  'australia_water_and_coastline',
  'live_departures',
  'live_vehicles_nearby',
  'transit_and_road_disruptions',
  'park_and_ride',
  'ev_chargers_nearby',
  'parking_nearby',
  'community_amenities_nearby',
  'low_bridges_and_limits',
  'emergency_warnings_and_fires',
  'fuel_price_cycle',
  'transit_fares',
  'speed_limit_check',
  'sky_events_and_aurora',
];

const pluginJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'plugin.json'), 'utf8'));
const geminiJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'gemini-extension.json'), 'utf8'));
const mcpConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'mcp_config.json'), 'utf8'));

assert.equal(pluginJson.$schema, 'https://antigravity.google/schemas/v1/plugin.json');
assert.match(pluginJson.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
assert.equal(pluginJson.name, 'wayaroo');
assert.equal(pluginJson.displayName, 'Wayaroo');
assert.match(pluginJson.version, /^\d+\.\d+\.\d+$/);
assert.equal(geminiJson.name, pluginJson.name);
assert.equal(geminiJson.version, pluginJson.version, 'plugin.json and gemini-extension.json versions must match');

// If GITHUB_REF_NAME is a release tag (e.g. v2.1.0), enforce tag === manifest version
const refTag = process.env.GITHUB_REF_NAME || '';
if (/^v\d+\.\d+\.\d+$/.test(refTag)) {
  assert.equal(refTag, `v${pluginJson.version}`, `Git tag ${refTag} must match manifest version v${pluginJson.version}`);
}

assert.ok(fs.existsSync(path.join(ROOT, pluginJson.logo)), 'Bundled SVG logo must exist');
assert.equal(pluginJson.suggestedPrompts?.length, 3);
assert.equal(pluginJson.author?.name, 'Ozrsym Pty Ltd');
assert.equal(pluginJson.license, 'MIT');

assert.equal(mcpConfig.mcpServers?.wayaroo?.url, 'https://app.wayaroo.com/mcp');
assert.equal(mcpConfig.mcpServers?.wayaroo?.authProviderType, undefined);
assert.equal(geminiJson.mcpServers?.wayaroo?.httpUrl, 'https://app.wayaroo.com/mcp');
assert.equal(geminiJson.mcpServers?.wayaroo?.url, undefined);

const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const geminiMd = fs.readFileSync(path.join(ROOT, 'GEMINI.md'), 'utf8');
const toolsRef = fs.readFileSync(path.join(ROOT, 'skills', 'wayaroo', 'references', 'tools-reference.md'), 'utf8');
const skillMd = fs.readFileSync(path.join(ROOT, 'skills', 'wayaroo', 'SKILL.md'), 'utf8');
assert.match(skillMd, /^---\nname: wayaroo\n/);

for (const tool of EXPECTED_TOOLS) {
  assert.ok(readme.includes(`\`${tool}\``), `README.md missing ${tool}`);
  assert.ok(geminiMd.includes(`\`${tool}\``), `GEMINI.md missing ${tool}`);
  assert.ok(toolsRef.includes(`\`${tool}\``), `tools-reference.md missing ${tool}`);
  assert.ok(`mcp_wayaroo_wayaroo_${tool}`.length <= 64, `Tool exceeds 64-char MCP limit: ${tool}`);
}

for (const cmd of ['fuel', 'toilets', 'departures', 'trip', 'weather', 'bins']) {
  const toml = fs.readFileSync(path.join(ROOT, 'commands', 'wayaroo', `${cmd}.toml`), 'utf8');
  assert.match(toml, /description\s*=\s*"/);
  assert.ok(toml.includes('{{args}}'), `${cmd}.toml missing {{args}}`);
}

function walk(dir) {
  const out = [];
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (d.name === '.git') continue;
    const p = path.join(dir, d.name);
    if (d.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const forbidden = [
  ['personal_name', new RegExp('raj' + 'bir', 'i')],
  ['personal_email', new RegExp('rjs' + 'arran', 'i')],
  ['local_home_path', new RegExp('/' + 'Users/' + '[A-Za-z0-9_-]+')],
  ['loopback_ip', new RegExp('127\\.' + '0\\.0\\.1')],
  ['localhost_port', new RegExp('local' + 'host:\\d*', 'i')],
  ['private_life_route', new RegExp('/' + 'life/', 'i')],
  ['private_scanner_route', new RegExp('/api/' + 'scanner', 'i')],
  ['api_key_leak', new RegExp('AIza[0-9A-Za-z_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}')],
];

for (const file of walk(ROOT)) {
  const text = fs.readFileSync(file, 'utf8');
  for (const [label, re] of forbidden) {
    assert.doesNotMatch(text, re, `Privacy/security check (${label}) failed in ${path.relative(ROOT, file)}`);
  }
}

console.log(`validate-bundle PASS (v${pluginJson.version}, ${EXPECTED_TOOLS.length} MCP tools, 6 commands, 0 PII)`);
