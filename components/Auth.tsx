import { supabase } from "@/utils/supabase"
import { AppState } from "react-native"


AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})


export default function AuthProvider() {

    return (
        <div>
            
        </div>
    )
}
