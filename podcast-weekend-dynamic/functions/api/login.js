import { json, isAuthorized, unauthorized } from "../utils.js";

export const onRequestPost = async ({ request, env }) => {
  if (!isAuthorized(request, env)) return unauthorized();
  return json({ ok: true });
};
