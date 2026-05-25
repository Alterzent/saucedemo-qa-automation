/**
 * Script para mover historias al Sprint activo y asignarlas al usuario
 */

import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const JIRA_BASE_URL = process.env.JIRA_BASE_URL;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;

const STORY_KEYS = [
  'SDQA-191', 'SDQA-192', 'SDQA-193', 'SDQA-194', 'SDQA-195', 'SDQA-196',
  'SDQA-197', 'SDQA-198', 'SDQA-199', 'SDQA-200', 'SDQA-201',
  'SDQA-202', 'SDQA-203', 'SDQA-204', 'SDQA-205', 'SDQA-206',
  'SDQA-207', 'SDQA-208', 'SDQA-209', 'SDQA-210', 'SDQA-211', 'SDQA-212',
  'SDQA-213', 'SDQA-214', 'SDQA-215'
];

async function jiraRequest(endpoint: string, method: string = 'GET', body?: object) {
  const url = `${JIRA_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    method,
    headers: {
      'Authorization': `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')}`,
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API error ${response.status}: ${errorText}`);
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function getCurrentUser() {
  console.log('🔍 Obteniendo información del usuario actual...');
  const user = await jiraRequest('/rest/api/3/myself');
  console.log(`   Usuario: ${user.displayName} (${user.accountId})`);
  return user;
}

async function getBoardId() {
  console.log('\n🔍 Buscando board del proyecto SDQA...');
  const data = await jiraRequest('/rest/agile/1.0/board?projectKeyOrId=SDQA');
  
  if (!data.values || data.values.length === 0) {
    throw new Error('No se encontró un board para el proyecto SDQA');
  }
  
  const board = data.values[0];
  console.log(`   Board: ${board.name} (ID: ${board.id})`);
  return board.id;
}

async function getActiveSprint(boardId: number) {
  console.log('\n🔍 Buscando sprint activo...');
  const data = await jiraRequest(`/rest/agile/1.0/board/${boardId}/sprint?state=active`);
  
  if (!data.values || data.values.length === 0) {
    // Si no hay sprint activo, buscar sprints futuros
    console.log('   No hay sprint activo, buscando sprints futuros...');
    const futureData = await jiraRequest(`/rest/agile/1.0/board/${boardId}/sprint?state=future`);
    
    if (!futureData.values || futureData.values.length === 0) {
      throw new Error('No se encontró ningún sprint activo o futuro');
    }
    
    const sprint = futureData.values[0];
    console.log(`   Sprint futuro encontrado: ${sprint.name} (ID: ${sprint.id})`);
    return sprint;
  }
  
  const sprint = data.values[0];
  console.log(`   Sprint activo: ${sprint.name} (ID: ${sprint.id})`);
  return sprint;
}

async function moveIssuesToSprint(sprintId: number, issueKeys: string[]) {
  console.log(`\n📦 Moviendo ${issueKeys.length} historias al sprint ${sprintId}...`);
  
  await jiraRequest(`/rest/agile/1.0/sprint/${sprintId}/issue`, 'POST', {
    issues: issueKeys
  });
  
  console.log('   ✅ Historias movidas al sprint');
}

async function assignIssueToUser(issueKey: string, accountId: string) {
  await jiraRequest(`/rest/api/3/issue/${issueKey}/assignee`, 'PUT', {
    accountId: accountId
  });
}

async function assignAllIssues(issueKeys: string[], accountId: string) {
  console.log(`\n👤 Asignando ${issueKeys.length} historias al usuario...`);
  
  let success = 0;
  let failed = 0;
  
  for (const key of issueKeys) {
    try {
      await assignIssueToUser(key, accountId);
      process.stdout.write('.');
      success++;
    } catch (error) {
      process.stdout.write('x');
      failed++;
    }
  }
  
  console.log(`\n   ✅ Asignadas: ${success}`);
  if (failed > 0) {
    console.log(`   ❌ Fallidas: ${failed}`);
  }
}

async function main() {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  📋 Mover Historias al Sprint y Asignar Usuario');
  console.log('═══════════════════════════════════════════════════════════════\n');

  try {
    // 1. Obtener usuario actual
    const user = await getCurrentUser();
    
    // 2. Obtener board del proyecto
    const boardId = await getBoardId();
    
    // 3. Obtener sprint activo
    const sprint = await getActiveSprint(boardId);
    
    // 4. Mover historias al sprint
    await moveIssuesToSprint(sprint.id, STORY_KEYS);
    
    // 5. Asignar historias al usuario
    await assignAllIssues(STORY_KEYS, user.accountId);
    
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('  ✅ COMPLETADO');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`\n  Sprint: ${sprint.name}`);
    console.log(`  Usuario: ${user.displayName}`);
    console.log(`  Historias: ${STORY_KEYS.length}`);
    
  } catch (error) {
    console.error('\n❌ Error:', error);
  }
}

main();
