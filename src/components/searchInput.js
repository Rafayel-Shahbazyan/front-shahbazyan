import React, { useState, useRef, useEffect } from 'react';
import { Box, Button, TextField } from '@mui/material';
import icons from '../icons.json';
import '../App.css';
import useDevice from '../hooks/useDevice';

const SearchInput = ({ searchValue, setSearchValue }) => {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const { isMobile } = useDevice();

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  return (
    <Box className="searchBar">
      <Box
        className={`searchContainer ${open ? 'open' : ''}`}
        sx={{
          '--search-width': isMobile ? '5.625rem' : '10rem',
        }}>
        <Button type="button" className="searchBtn" onClick={() => setOpen(prev => !prev)}>
          <img src={icons.searchIcon['1x']} srcSet={`${icons.searchIcon['1x']} 1x`} alt="Search" />
        </Button>

        <TextField
          id="searchValue"
          inputRef={inputRef}
          name="searchValue"
          type="text"
          label="Search"
          className="searchInput"
          size="small"
          placeholder="Title or text"
          value={searchValue}
          onChange={e => setSearchValue(e.target.value)}
          InputProps={{
            sx: {
              borderRadius: 4,
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default SearchInput;
