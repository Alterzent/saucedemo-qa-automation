/**
 * Script para consultar las épicas e historias del Sprint 1 en Jira
 */

import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const JIRA_BASE_URL = process.env.JIRA_BASE_URL;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;
const JIRA_PROJECT_KEY = process.env.JIRA_PROJECT_KEY || 'SDQA';

interface JiraIssue {
  key: string;
  fields: {
    summary: string;
    issuetype: { name: string };
    status: { name: string };
    parent?: { key: string; fields: { summary: string } };
    priority?: { name: string };
    labels?: string[];
  };
}

async function fetchJiraIssues(jql: string): Promise<JiraIssue[]> {
  // Using the new JQL search endpoint
  const url = `${JIRA_BASE_URL}/rest/api/3/search/jql`;
  console.log('Fetching from:', url);
  
  const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        jql: jql,
        maxResults: 100,
        fields: ['summary', 'issuetype', 'status', 'parent', 'priority', 'labels']
      })
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error response:', errorText);
    throw new Error(`Jira API error: ${response.status}`);
  }

  const data = await response.json() as { issues: JiraIssue[] };
  return data.issues;
}

async function main() {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  📊 SauceDemo QA Automation - Jira Sprint 1 Overview');
  console.log('═══════════════════════════════════════════════════════════════\n');

  // Fetch Epics
  console.log('📁 ÉPICAS DEL PROYECTO\n');
  const epics = await fetchJiraIssues(`project = ${JIRA_PROJECT_KEY} AND issuetype = Epic ORDER BY key ASC`);
  
  const epicMap = new Map<string, { summary: string; stories: JiraIssue[] }>();
  
  for (const epic of epics) {
    console.log(`  ${epic.key} - ${epic.fields.summary}`);
    epicMap.set(epic.key, { summary: epic.fields.summary, stories: [] });
  }

  console.log(`\n  Total Épicas: ${epics.length}\n`);

  // Fetch Stories
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('📝 HISTORIAS POR ÉPICA\n');
  
  const stories = await fetchJiraIssues(`project = ${JIRA_PROJECT_KEY} AND issuetype = Historia ORDER BY key ASC`);
  
  // Group stories by epic
  const orphanStories: JiraIssue[] = [];
  
  for (const story of stories) {
    if (story.fields.parent) {
      const epicKey = story.fields.parent.key;
      if (epicMap.has(epicKey)) {
        epicMap.get(epicKey)!.stories.push(story);
      } else {
        orphanStories.push(story);
      }
    } else {
      orphanStories.push(story);
    }
  }

  // Display stories grouped by epic
  for (const [epicKey, epicData] of epicMap) {
    console.log(`\n📁 ${epicKey} - ${epicData.summary}`);
    console.log('─'.repeat(60));
    
    if (epicData.stories.length === 0) {
      console.log('   (Sin historias vinculadas)');
    } else {
      for (const story of epicData.stories) {
        const status = story.fields.status.name;
        const priority = story.fields.priority?.name || 'N/A';
        const labels = story.fields.labels?.join(', ') || '';
        console.log(`   📝 ${story.key} - ${story.fields.summary}`);
        console.log(`      Estado: ${status} | Prioridad: ${priority}`);
        if (labels) console.log(`      Labels: ${labels}`);
      }
    }
    console.log(`   Total: ${epicData.stories.length} historias`);
  }

  // Orphan stories (not linked to any epic)
  if (orphanStories.length > 0) {
    console.log('\n⚠️  HISTORIAS SIN ÉPICA VINCULADA');
    console.log('─'.repeat(60));
    for (const story of orphanStories) {
      console.log(`   📝 ${story.key} - ${story.fields.summary}`);
    }
    console.log(`   Total: ${orphanStories.length} historias huérfanas`);
  }

  // Summary
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('📊 RESUMEN');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log(`   Épicas: ${epics.length}`);
  console.log(`   Historias: ${stories.length}`);
  console.log(`   Historias vinculadas: ${stories.length - orphanStories.length}`);
  console.log(`   Historias sin épica: ${orphanStories.length}`);
}

main().catch(console.error);
