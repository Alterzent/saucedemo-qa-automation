/**
 * Script para listar todos los issues del proyecto SDQA
 */

import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const JIRA_BASE_URL = process.env.JIRA_BASE_URL;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;

interface JiraIssue {
  key: string;
  fields: {
    summary: string;
    issuetype: { name: string };
    status: { name: string };
    parent?: { key: string; fields: { summary: string } };
  };
}

async function fetchAllIssues(): Promise<JiraIssue[]> {
  const url = `${JIRA_BASE_URL}/rest/api/3/search/jql`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      jql: 'project = SDQA ORDER BY key DESC',
      maxResults: 100,
      fields: ['summary', 'issuetype', 'status', 'parent']
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error:', errorText);
    throw new Error(`Jira API error: ${response.status}`);
  }

  const data = await response.json();
  console.log('Response structure:', JSON.stringify(data, null, 2).substring(0, 500));
  const issues = (data as { issues: JiraIssue[] }).issues || [];
  console.log(`Total issues retornados: ${issues.length}\n`);
  return issues;
}

async function main() {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  📋 Listado de Issues en Proyecto SDQA');
  console.log('═══════════════════════════════════════════════════════════════\n');

  try {
    const issues = await fetchAllIssues();
    
    // Agrupar por tipo
    const byType: Record<string, JiraIssue[]> = {};
    
    for (const issue of issues) {
      const type = issue.fields.issuetype.name;
      if (!byType[type]) byType[type] = [];
      byType[type].push(issue);
    }
    
    // Mostrar por tipo
    for (const [type, typeIssues] of Object.entries(byType)) {
      console.log(`\n📁 ${type.toUpperCase()} (${typeIssues.length})`);
      console.log('────────────────────────────────────────────────────────────');
      
      for (const issue of typeIssues) {
        const parent = issue.fields.parent 
          ? ` [Parent: ${issue.fields.parent.key}]`
          : '';
        console.log(`  ${issue.key}: ${issue.fields.summary}${parent}`);
      }
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
