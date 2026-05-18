self.addEventListener('install',event=>{
  self.skipWaiting();
});

self.addEventListener('activate',event=>{
  event.waitUntil(self.clients.claim());
});

self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{
      for(const client of clients){
        if('focus' in client)return client.focus();
      }
      if(self.clients.openWindow)return self.clients.openWindow('./');
    })
  );
});

self.addEventListener('push',event=>{
  let data={title:'Account|Ability',body:'Stay accountable.'};
  try{
    if(event.data)data=event.data.json();
  }catch(e){
    data.body=event.data?event.data.text():data.body;
  }
  event.waitUntil(
    self.registration.showNotification(data.title||'Account|Ability',{
      body:data.body||'Stay accountable.',
      tag:data.tag||`aa-goal-reminder-${Date.now()}`,
      renotify:true,
      requireInteraction:true,
      vibrate:[200,100,200],
      timestamp:Date.now(),
      data:data.url||'./'
    })
  );
});
