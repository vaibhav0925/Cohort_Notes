import { useMemo, useState } from 'react'
import { RecoilRoot, useRecoilState, useRecoilValue } from 'recoil'
import { jobskAtom, messagingAtom, networkAtom, notificationsAtom, totalNotificationSelector } from './store/atoms/atoms'


function App() {
  return <div>
    <RecoilRoot>
      <MainApp/>
    </RecoilRoot>
  </div>
}

function MainApp(){
  const networkCount = useRecoilValue(networkAtom);
  const jobsCount = useRecoilValue(jobskAtom);
  const messagingCount = useRecoilValue(messagingAtom);
  const notificationsCount = useRecoilValue(notificationsAtom);
  const totalNotificationsCount = useRecoilValue(totalNotificationSelector);

  /*
  //usememo
  const totalNotificationsCount = useMemo(() => {
    return networkCount + jobsCount + messagingCount + notificationsCount
  }, [networkCount, jobsCount, messagingCount, notificationsCount])
  */

  return (
    <>
      <button>Home</button>
      <button>Networks ({networkCount >= 100 ? "99+" : networkCount})</button>
      <button>Jobs ({jobsCount >= 100 ? "99+" : jobsCount })</button>
      <button>Messaging ({messagingCount >= 100 ? "99+" : messagingCount})</button>
      <button>Notafications ({notificationsCount >= 100 ? "99+" : notificationsCount})</button>
      <button>Me ({totalNotificationsCount})</button>
    </>
  )
}

export default App
