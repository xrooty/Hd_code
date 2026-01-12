import React from 'react'
import { useGlobalState } from '../../Context/Context'
import Cookies from 'js-cookie';
import bydefault from '../../assets/user2.png';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
const settings = [
    { name: 'Profile', link: '/profile' },
    { name: 'Account', link: '/account' },
    { name: 'Upgarde Plan', link: '/pricing' },
    { name: 'Dashboard', link: '/dashboard' },
    { name: 'Logout', link: '/' }
];
function NavbarProfileCompo() {
    const { userData } = useGlobalState();
    const id = Cookies.get('id')
    const token = Cookies.get('token');
    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    return (
        <>
            {
                id && token ?
                    <Box sx={{ flexGrow: 0 }}>
                        <Tooltip title="Open settings">
                            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                {
                                    userData?.profileImage ?
                                        <Avatar alt="Remy Sharp" src={userData.profileImage && userData.profileImage} />
                                        : <Avatar alt="Remy Sharp" src={bydefault} />
                                }
                            </IconButton>
                        </Tooltip>
                        <Menu
                            sx={{ mt: '45px', width: '300px' }}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            <Box sx={{ width: '200px' }}>
                                {settings.map((setting) => (
                                    <MenuItem key={setting.name} onClick={handleCloseUserMenu}>
                                        <Typography
                                            component={Link}
                                            to={setting.link}
                                            sx={{ textAlign: 'center', textDecoration: 'none', color: 'inherit' }}
                                        >
                                            {setting.name}
                                        </Typography>
                                    </MenuItem>
                                ))}
                            </Box>
                        </Menu>
                    </Box> : <Link className='btn border text-white' to={'/login'}>Signup</Link>
            }
        </>
    )
}

export default NavbarProfileCompo