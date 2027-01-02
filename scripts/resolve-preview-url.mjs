#!/usr/bin/env node
/**
 * URL del preview de Vercel para el SHA del PR.
 * deployment_status la trae; en pull_request se lee de la API de GitHub.
 */
const sha = process.env.PREVIEW_SHA || process.env.GITHUB_SHA
const repo = process.env.GITHUB_REPOSITORY
const token = process.env.GITHUB_TOKEN
if (!sha || !repo || !token) {
  console.error('Faltan GITHUB_SHA, GITHUB_REPOSITORY o GITHUB_TOKEN para resolver el preview.')
  process.exit(1)
}

const response = await fetch(`https://api.github.com/repos/${repo}/deployments?sha=${sha}&per_page=20`, {
  headers: {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
  },
})
if (!response.ok) {
  console.error(`GitHub deployments ${response.status}`)
  process.exit(1)
}
const deployments = await response.json()
for (const deployment of deployments) {
  if (deployment.environment === 'Production') continue
  const statuses = await fetch(deployment.statuses_url, {
    headers: {
      authorization: `Bearer ${token}`,
      accept: 'application/vnd.github+json',
    },
  }).then((item) => item.json())
  const success = statuses.find((status) => status.state === 'success' && (status.environment_url || status.target_url))
  const url = success?.environment_url || success?.target_url
  if (url) {
    process.stdout.write(url)
    process.exit(0)
  }
}
console.error('No hay un deployment de preview exitoso para este SHA.')
process.exit(1)
