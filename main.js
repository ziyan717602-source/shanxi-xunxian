const invite = document.querySelector("#invite-code");
const status = document.querySelector("#invite-status");
const expiresAt = Date.parse(invite.dataset.expires);

if (Date.now() < expiresAt) {
  invite.hidden = false;
  status.textContent = "陕仙会之寻仙之夜：启动。群邀请标注为 12 月 9 日前有效。";
} else {
  status.textContent = "这次活动的微信群邀请已到期。玩法与纪念票答案仍可在本页查看。";
}
