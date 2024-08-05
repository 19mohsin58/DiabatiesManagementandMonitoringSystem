import { Box } from "@mui/material";
import React from "react";
import Inprogress from "../Components/Inprogress";

function ContactUs({screenHeight}){
    return(
        <Box>
            <Inprogress screenHeight={screenHeight} />
        </Box>
    )
}

export default ContactUs