import axios from "axios";
import { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } from "../config/env";

export async function exchangeCodeForToken(code: string, redirectUri?: string) {
  const url = `https://github.com/login/oauth/access_token`;
  const resp = await axios.post(url, {
    client_id: GITHUB_CLIENT_ID,
    client_secret: GITHUB_CLIENT_SECRET,
    code,
    redirect_uri: redirectUri
  }, {
    headers: { Accept: "application/json" }
  });
  return resp.data; // contains access_token
}

export async function getAuthenticatedUser(accessToken: string) {
  const resp = await axios.get("https://api.github.com/user", {
    headers: { Authorization: `token ${accessToken}`, Accept: "application/vnd.github.v3+json" }
  });
  return resp.data;
}

export async function getUserRepos(accessToken: string) {
  const resp = await axios.get("https://api.github.com/user/repos?per_page=100&type=owner&sort=updated", {
    headers: { Authorization: `token ${accessToken}` }
  });
  return resp.data;
}

export async function getRepoLanguages(accessToken: string, owner: string, repo: string) {
  const resp = await axios.get(`https://api.github.com/repos/${owner}/${repo}/languages`, {
    headers: { Authorization: `token ${accessToken}` }
  });
  return resp.data;
}
