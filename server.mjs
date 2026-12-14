// Serves a bilingual demo and a stateless, read-only MCP endpoint.
// Uses the public MCP SDK pattern documented in TensorPass's web-components example.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { articles, SEARCH_TOOL, searchArticles } from './knowledge.mjs';

const port = Number(process.env.PORT ?? 7107);
const host = process.env.HOST ?? '127.0.0.1';
function mcpServer() {
  const server = new Server({name:'it-support-knowledge',version:'1.0.0'},{capabilities:{tools:{}}});
  server.setRequestHandler(ListToolsRequestSchema, async () => ({tools:[SEARCH_TOOL]}));
  server.setRequestHandler(CallToolRequestSchema, async ({params}) => {
    const result = params.name === SEARCH_TOOL.name ? searchArticles(params.arguments) : {error:'Unknown tool.'};
    return {isError:!!result.error,content:[{type:'text',text:JSON.stringify(result)}]};
  });
  return server;
}
function json(res,status,value) {
  res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}).end(JSON.stringify(value));
}
function allowedOrigin(req) {
  if (!req.headers.origin) return true;
  if (process.env.PUBLIC_ORIGIN) return req.headers.origin === process.env.PUBLIC_ORIGIN;
  return req.headers.origin === `http://${host}:${port}` || (host === '127.0.0.1' && req.headers.origin === `http://localhost:${port}`);
}
async function handle(req,res) {
  const url = new URL(req.url ?? '/', 'http://localhost');
  if (url.pathname === '/api/mcp') {
    if (!allowedOrigin(req)) return json(res,403,{error:'Origin not allowed'});
    if (req.method !== 'POST') {res.setHeader('Allow','POST');return json(res,405,{error:'POST required'});}
    const server = mcpServer();
    const transport = new StreamableHTTPServerTransport({sessionIdGenerator:undefined,enableJsonResponse:true});
    res.on('close',()=>{void transport.close();void server.close();});
    await server.connect(transport);
    await transport.handleRequest(req,res);
    return;
  }
  if (req.method !== 'GET') return json(res,405,{error:'GET required'});
  if (url.pathname === '/api/articles') return json(res,200,articles.map(({id,en,fr})=>({id,en,fr})));
  if (url.pathname === '/') {
    const page = await readFile(new URL('./index.html',import.meta.url));
    res.writeHead(200,{'content-type':'text/html; charset=utf-8','x-content-type-options':'nosniff'}).end(page);
    return;
  }
  return json(res,404,{error:'Not found'});
}
createServer((req,res)=>{handle(req,res).catch(error=>{console.error(error);if(!res.headersSent)json(res,500,{error:'Internal server error'});else res.end();});}).listen(port,host,()=>console.log(`Helpdesk: http://${host}:${port}`));
