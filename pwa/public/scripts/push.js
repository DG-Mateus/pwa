if ('serviceWorker' in navigator && 'PushManager' in window) {
  document.getElementById('notify-btn').addEventListener('click', async () => {
    const reg = await navigator.serviceWorker.register('/service-worker.js');
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: 'BN1DUMMYKEY'
    });
    console.log('Push registrado:', sub);
  });
}
