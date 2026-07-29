import { Box, Typography, AppBar, Toolbar, Button } from '@mui/material';

 const Header = () => {
  return (
    <Box>
        <AppBar>
            <Toolbar>
                <Typography>
                Lycheeret
                </Typography>

                <Button>About</Button>
                <Button>Home</Button>
                <Button>Products</Button>
                <Button>Contacts</Button>

            </Toolbar>
        </AppBar>
    </Box>
  );
}

export default App;