#!/usr/bin/env node

/**
 * Hackmate Backend API Test Suite
 * Run with: node utils/testAPI.js
 * 
 * Tests all API endpoints to ensure backend is working correctly
 */

const API_URL = 'http://localhost:5000/api';
const COLORS = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

let testResults = {
  passed: 0,
  failed: 0,
  profileId: null,
  teamId: null,
};

const log = {
  title: (msg) => console.log(`\n${COLORS.cyan}━━━ ${msg} ━━━${COLORS.reset}`),
  success: (msg) => console.log(`${COLORS.green}✓ ${msg}${COLORS.reset}`),
  error: (msg) => console.log(`${COLORS.red}✗ ${msg}${COLORS.reset}`),
  info: (msg) => console.log(`${COLORS.blue}ℹ ${msg}${COLORS.reset}`),
  warning: (msg) => console.log(`${COLORS.yellow}⚠ ${msg}${COLORS.reset}`),
};

async function test(name, fn) {
  try {
    await fn();
    log.success(name);
    testResults.passed++;
  } catch (error) {
    log.error(`${name}: ${error.message}`);
    testResults.failed++;
  }
}

async function testAPI() {
  console.log(`\n${COLORS.blue}
  ╔════════════════════════════════════════╗
  ║    🧪 Hackmate Backend API Test        ║
  ║    Testing all endpoints...            ║
  ╚════════════════════════════════════════╝
  ${COLORS.reset}`);

  // Health Check
  log.title('Health Check');
  await test('Server is running', async () => {
    const res = await fetch(`${API_URL.replace('/api', '')}/api/health`);
    if (!res.ok) throw new Error('Health check failed');
  });

  // Profile Tests
  log.title('Profile Endpoints');

  await test('Get all profiles', async () => {
    const res = await fetch(`${API_URL}/profiles`);
    const data = await res.json();
    if (!data.success || !Array.isArray(data.data)) throw new Error('Invalid response');
    log.info(`Found ${data.count} profiles`);
  });

  await test('Create new profile', async () => {
    const res = await fetch(`${API_URL}/profiles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        location: 'Test City',
        role: 'Developer',
        experience: 'Intermediate',
        availability: 'Weekend',
        skills: ['Test', 'Node.js'],
        bio: 'Test profile',
        domains: ['Web'],
      }),
    });
    const data = await res.json();
    if (!data.success || !data.data._id) throw new Error('Failed to create profile');
    testResults.profileId = data.data._id;
    log.info(`Created profile: ${data.data._id}`);
  });

  if (testResults.profileId) {
    await test('Get profile by ID', async () => {
      const res = await fetch(`${API_URL}/profiles/${testResults.profileId}`);
      const data = await res.json();
      if (!data.success) throw new Error('Failed to get profile');
    });

    await test('Update profile', async () => {
      const res = await fetch(`${API_URL}/profiles/${testResults.profileId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Updated Test User',
          location: 'Test City',
          role: 'Developer',
          experience: 'Advanced',
          availability: 'Full-time',
          skills: ['Test', 'Node.js', 'React'],
          bio: 'Updated test profile',
          domains: ['Web'],
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error('Failed to update profile');
    });

    await test('Search profiles', async () => {
      const res = await fetch(`${API_URL}/profiles/search?q=test`);
      const data = await res.json();
      if (!data.success) throw new Error('Search failed');
      log.info(`Found ${data.count} matching profiles`);
    });
  }

  // Team Tests
  log.title('Team Endpoints');

  if (testResults.profileId) {
    await test('Create team', async () => {
      const res = await fetch(`${API_URL}/teams`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test Team',
          description: 'Testing team creation',
          leader: testResults.profileId,
          domains: ['Web'],
          requiredRoles: ['Designer'],
        }),
      });
      const data = await res.json();
      if (!data.success || !data.data._id) throw new Error('Failed to create team');
      testResults.teamId = data.data._id;
      log.info(`Created team: ${data.data._id}`);
    });
  }

  await test('Get all teams', async () => {
    const res = await fetch(`${API_URL}/teams`);
    const data = await res.json();
    if (!data.success || !Array.isArray(data.data)) throw new Error('Invalid response');
    log.info(`Found ${data.count} teams`);
  });

  if (testResults.teamId) {
    await test('Get team by ID', async () => {
      const res = await fetch(`${API_URL}/teams/${testResults.teamId}`);
      const data = await res.json();
      if (!data.success) throw new Error('Failed to get team');
    });

    await test('Update team', async () => {
      const res = await fetch(`${API_URL}/teams/${testResults.teamId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Updated Test Team',
          status: 'active',
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error('Failed to update team');
    });
  }

  // Match Tests
  log.title('Match & Recommendation Endpoints');

  await test('Get all matches', async () => {
    const res = await fetch(`${API_URL}/matches?limit=5`);
    const data = await res.json();
    if (!data.success) throw new Error('Failed to get matches');
    log.info(`Found ${data.count} matches (showing ${data.currentPage}/${data.pages} pages)`);
  });

  if (testResults.profileId) {
    await test('Get recommendations for profile', async () => {
      const res = await fetch(
        `${API_URL}/matches/profile/${testResults.profileId}/recommendations?limit=3`
      );
      const data = await res.json();
      if (!data.success) throw new Error('Failed to get recommendations');
      log.info(`Found ${data.count} recommendations`);
      if (data.count > 0) {
        log.info(`Top match score: ${data.data[0].compatibility.score}/100`);
      }
    });
  }

  // Cleanup
  log.title('Cleanup');

  if (testResults.teamId) {
    await test('Delete team', async () => {
      const res = await fetch(`${API_URL}/teams/${testResults.teamId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!data.success) throw new Error('Failed to delete team');
    });
  }

  if (testResults.profileId) {
    await test('Delete profile', async () => {
      const res = await fetch(`${API_URL}/profiles/${testResults.profileId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!data.success) throw new Error('Failed to delete profile');
    });
  }

  // Results
  const total = testResults.passed + testResults.failed;
  const passRate = ((testResults.passed / total) * 100).toFixed(0);

  console.log(`\n${COLORS.cyan}━━━ Test Results ━━━${COLORS.reset}`);
  console.log(`${COLORS.green}✓ Passed: ${testResults.passed}${COLORS.reset}`);
  if (testResults.failed > 0) {
    console.log(`${COLORS.red}✗ Failed: ${testResults.failed}${COLORS.reset}`);
  }
  console.log(`📊 Pass Rate: ${passRate}%\n`);

  if (testResults.failed === 0) {
    console.log(`${COLORS.green}✨ All tests passed! Backend is working perfectly! ✨${COLORS.reset}\n`);
    process.exit(0);
  } else {
    console.log(
      `${COLORS.red}⚠️  Some tests failed. Check your backend setup.${COLORS.reset}\n`
    );
    process.exit(1);
  }
}

// Run tests
testAPI().catch((error) => {
  log.error(`Test suite error: ${error.message}`);
  process.exit(1);
});
