import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, Rating } from '@mui/material';

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
}));

export default function RecipeReviewCard({currentItem,index}) {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Card sx={{ boxShadow:'none',border:'1px solid #dbdbdb',background:'#fbfbfb',width: 310, mx: 1,mb:1,'& .MuiCardContent-root:last-child':{
        paddingBottom:'16px!important'
    } , borderRadius:'8px'}}>
    <CardContent>
      <Box display="flex" alignItems="center" mb={2}>
        <Avatar src={currentItem.image} sx={{ width: 50, height: 50 }} />
        <Box ml={1} sx={{width:'100%'}}>
         <Box sx={{display:'flex', flexDirection:'row', justifyContent:'space-between',width:'100%', }}>
         <Typography sx={{fontSize:'15px', color:'#001B58', fontWeight:"600"}}>{currentItem.name}</Typography>
         <Rating value={currentItem.rating} precision={0.5} readOnly size="small"/>
         </Box>
          <Typography sx={{fontSize:'14px',color:'#0065D7'}}>{currentItem.title}</Typography>
          
        </Box>
      </Box>
      <Typography sx={{fontSize:'13px',}} color="text.secondary">{currentItem.testimonial}</Typography>
     <Box sx={{width:"100%", display:'flex', justifyContent:"flex-end", alignItems:'end',height: index % 3 === 0 ? "auto" : 100,}}>
     <Typography fontSize={'13px'} color="text.secondary" mt={1} >
        {currentItem.weeksAgo}
      </Typography>
     </Box>
    </CardContent>
  </Card>
  );
}