import { Box } from "@mui/material";
import React from "react";
import Inprogress from "../Components/Inprogress";

function WhoWeAre({screenHeight}){
    return(
        <Box>
            <Inprogress screenHeight={screenHeight} />
        </Box>
    )
}

export default WhoWeAre