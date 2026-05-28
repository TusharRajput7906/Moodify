import { getSong } from "../../home/services/song.api";
import { SongContext } from "../../home/song.context";
import { useContext } from "react";

export const useSong=()=>{
    const context = useContext(SongContext);

    const {loading , setLoading, song, setSong} =context;

    async function handleGetSong({ mood, expression }){
        setLoading(true);
        try {
            // console.log("detected expression:", expression);
            // console.log("mapped mood:", mood);
            const data = await getSong({ mood });
            setSong(data.song);
            return data;
        } finally {
            setLoading(false);
        }
    }

    return {loading, song, handleGetSong}

}