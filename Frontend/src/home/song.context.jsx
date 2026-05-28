import {createContext} from "react"
import { useState } from "react"

export const SongContext = createContext();

export const SongContextProvider = ({children})=>{
        const [song,setSong] = useState({
  "url": "https://ik.imagekit.io/gk0an4pxp4/cohort-2/moodify/songs/Jatt_Mehkma__RiskyjaTT.CoM__zi-Ht3ImE.mp3",
  "posterUrl": "https://ik.imagekit.io/gk0an4pxp4/cohort-2/moodify/posters/Jatt_Mehkma__RiskyjaTT.CoM__0JatAXwUf.jpeg",
  "title": "Jatt Mehkma (RiskyjaTT.CoM)",
  "mood": "happy",
})
const [loading ,setLoading] = useState(false);

return(
    <SongContext.Provider value={{loading , setLoading, song, setSong}}>
        {children}
    </SongContext.Provider>
)

}