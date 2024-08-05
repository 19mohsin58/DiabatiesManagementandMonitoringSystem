import { Box } from "@mui/material";
import React from "react";
import Inprogress from "../Components/Inprogress";

function FAQs({screenHeight}){
    return(
        <Box>
            <Inprogress screenHeight={screenHeight} />
        </Box>
    )
}

export default FAQs