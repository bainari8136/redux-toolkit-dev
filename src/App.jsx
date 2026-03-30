import { useDispatch,useSelector } from 'react-redux'
import { fetchUsers} from './slices/userSlice'
import { useEffect } from 'react'

function App() {
  const dispatch=useDispatch()
  const {data=[],status='idle',error=null}=useSelector(state=>state.users||{})

  useEffect(()=>{dispatch(fetchUsers())},[dispatch])

  if(status==='loading'){return <p>loading ...</p>}
  if(status==='failed'){return <p>Error:{error}</p>}
  return (
    <div>
      <ul>
        {
          data.map(user=>(<li key={user.id}>{user.name}</li>))
        }
      </ul>
    </div>
  )
}

export default App
