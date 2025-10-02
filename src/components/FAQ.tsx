import React, { useState, useMemo, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Chip,
  InputAdornment,
  Paper,
  Stack,
  Button,
  AppBar,
  Toolbar,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@mui/icons-material/Search';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { Link } from 'react-router-dom';
import { faqData as staticFaqData } from '../data/faqData';
import { githubService } from '../services/githubService';
import type { FAQItem } from '../types/faq';

const FAQ: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expanded, setExpanded] = useState<number | false>(false);
  const [faqData, setFaqData] = useState<FAQItem[]>(staticFaqData);
  const [loading, setLoading] = useState(false);

  // Load FAQ data from GitHub on component mount
  useEffect(() => {
    const loadFAQData = async () => {
      try {
        setLoading(true);
        const data = await githubService.getFAQData();
        if (data.faqs && data.faqs.length > 0) {
          setFaqData(data.faqs);
        }
      } catch (error) {
        console.error('Failed to load FAQ data from GitHub:', error);
        // Keep using static data as fallback
      } finally {
        setLoading(false);
      }
    };

    loadFAQData();
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(faqData.map((item: FAQItem) => item.category)));
    return ['All', ...uniqueCategories];
  }, [faqData]);

  // Filter FAQs based on search query and category
  const filteredFAQs = useMemo(() => {
    return faqData.filter((faq) => {
      const matchesSearch = 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === 'All' || faq.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, faqData]);

  const handleAccordionChange = (panel: number) => (
    _event: React.SyntheticEvent,
    isExpanded: boolean
  ) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <>
      {/* Admin Bar */}
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            FAQ System
          </Typography>
          <Button
            color="inherit"
            component={Link}
            to="/admin"
            startIcon={<AdminPanelSettingsIcon />}
          >
            Admin
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 6 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <HelpOutlineIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Frequently Asked Questions
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Find answers to common questions about React and our services
            {loading && ' (Loading latest content...)'}
          </Typography>

        {/* Search Bar */}
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search for questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{
            mb: 3,
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'background.paper',
              borderRadius: 2,
            },
          }}
        />

        {/* Category Filters */}
        <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" useFlexGap>
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => handleCategoryClick(category)}
              color={selectedCategory === category ? 'primary' : 'default'}
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              sx={{ 
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 2,
                },
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* FAQ Items */}
      {filteredFAQs.length > 0 ? (
        <Box>
          {filteredFAQs.map((faq) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleAccordionChange(faq.id)}
              sx={{
                mb: 2,
                borderRadius: 2,
                '&:before': {
                  display: 'none',
                },
                boxShadow: expanded === faq.id ? 4 : 1,
                transition: 'all 0.3s',
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  '& .MuiAccordionSummary-content': {
                    my: 2,
                  },
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Typography variant="h6" component="h3" fontWeight="medium">
                    {faq.question}
                  </Typography>
                  <Chip
                    label={faq.category}
                    size="small"
                    sx={{ mt: 1 }}
                    color="primary"
                    variant="outlined"
                  />
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      ) : (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: 'center',
            backgroundColor: 'grey.50',
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No questions found matching your search.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Try adjusting your search terms or category filter.
          </Typography>
        </Paper>
      )}

      {/* Footer */}
      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Can't find what you're looking for?{' '}
          <Typography
            component="span"
            variant="body2"
            color="primary"
            sx={{ cursor: 'pointer', fontWeight: 'medium' }}
          >
            Contact our support team
          </Typography>
        </Typography>
      </Box>
    </Container>
    </>
  );
};

export default FAQ;
