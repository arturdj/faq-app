import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  AppBar,
  Toolbar,
  Avatar,
  Menu,
  MenuItem,
  Alert,
  Snackbar,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  Add as AddIcon,
  Logout as LogoutIcon,
  GitHub as GitHubIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { githubService } from '../services/githubService';
import type { FAQData, FAQItem } from '../types/faq';
import FAQEditor from './FAQEditor';
import FAQList from './FAQList';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [faqData, setFaqData] = useState<FAQData>({
    faqs: [],
    categories: [],
    lastUpdated: '',
    version: '1.0.0',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [editingFAQ, setEditingFAQ] = useState<FAQItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [commitDialogOpen, setCommitDialogOpen] = useState(false);
  const [commitMessage, setCommitMessage] = useState('');
  const [prTitle, setPrTitle] = useState('');
  const [prBody, setPrBody] = useState('');
  const [pendingChanges, setPendingChanges] = useState<FAQData | null>(null);

  useEffect(() => {
    loadFAQData();
  }, []);

  const loadFAQData = async () => {
    try {
      setLoading(true);
      const data = await githubService.getFAQData();
      setFaqData(data);
      setError('');
    } catch (err) {
      setError('Failed to load FAQ data from GitHub');
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
  };

  const handleAddFAQ = () => {
    setEditingFAQ(null);
    setIsEditorOpen(true);
  };

  const handleEditFAQ = (faq: FAQItem) => {
    setEditingFAQ(faq);
    setIsEditorOpen(true);
  };

  const handleDeleteFAQ = (id: number) => {
    const updatedFAQs = faqData.faqs.filter(faq => faq.id !== id);
    const updatedCategories = Array.from(new Set(updatedFAQs.map(faq => faq.category)));
    
    setFaqData({
      ...faqData,
      faqs: updatedFAQs,
      categories: updatedCategories,
    });
  };

  const handleSaveFAQ = (faq: FAQItem) => {
    let updatedFAQs: FAQItem[];
    
    if (editingFAQ) {
      // Update existing FAQ
      updatedFAQs = faqData.faqs.map(item => 
        item.id === faq.id ? { ...faq, updatedAt: new Date().toISOString() } : item
      );
    } else {
      // Add new FAQ
      const newId = Math.max(...faqData.faqs.map(f => f.id), 0) + 1;
      const newFAQ = {
        ...faq,
        id: newId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      updatedFAQs = [...faqData.faqs, newFAQ];
    }

    const updatedCategories = Array.from(new Set(updatedFAQs.map(faq => faq.category)));
    
    setFaqData({
      ...faqData,
      faqs: updatedFAQs,
      categories: updatedCategories,
    });

    setIsEditorOpen(false);
    setEditingFAQ(null);
  };

  const handleCreatePR = () => {
    setPendingChanges(faqData);
    setCommitMessage(`Update FAQ content - ${new Date().toLocaleDateString()}`);
    setPrTitle(`FAQ Content Update - ${new Date().toLocaleDateString()}`);
    setPrBody('This PR contains updates to the FAQ content made through the admin interface.');
    setCommitDialogOpen(true);
  };

  const handleSubmitPR = async () => {
    if (!pendingChanges || !user) return;

    try {
      setLoading(true);
      const prUrl = await githubService.createPullRequest(
        pendingChanges,
        commitMessage,
        prTitle,
        prBody,
        user.email
      );
      
      setSuccess(`Pull request created successfully! View it at: ${prUrl}`);
      setCommitDialogOpen(false);
      setPendingChanges(null);
      setCommitMessage('');
      setPrTitle('');
      setPrBody('');
    } catch (err) {
      setError('Failed to create pull request');
      console.error('PR creation error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && faqData.faqs.length === 0) {
    return (
      <Container>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Typography>Loading FAQ data...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            FAQ Admin Dashboard
          </Typography>
          <Button
            color="inherit"
            startIcon={<RefreshIcon />}
            onClick={loadFAQData}
            disabled={loading}
            sx={{ mr: 2 }}
          >
            Refresh
          </Button>
          <Button
            color="inherit"
            startIcon={<GitHubIcon />}
            onClick={handleCreatePR}
            disabled={loading}
            sx={{ mr: 2 }}
          >
            Create PR
          </Button>
          <Avatar
            src={user?.avatar}
            alt={user?.name}
            sx={{ cursor: 'pointer' }}
            onClick={handleMenuOpen}
          />
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            FAQ Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Total FAQs: {faqData.faqs.length} | Categories: {faqData.categories.length}
          </Typography>
          {faqData.lastUpdated && (
            <Typography variant="caption" color="text.secondary">
              Last updated: {new Date(faqData.lastUpdated).toLocaleString()}
            </Typography>
          )}
        </Box>

        <FAQList
          faqs={faqData.faqs}
          onEdit={handleEditFAQ}
          onDelete={handleDeleteFAQ}
        />

        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={handleAddFAQ}
        >
          <AddIcon />
        </Fab>
      </Container>

      <FAQEditor
        open={isEditorOpen}
        faq={editingFAQ}
        onSave={handleSaveFAQ}
        onClose={() => {
          setIsEditorOpen(false);
          setEditingFAQ(null);
        }}
        existingCategories={faqData.categories}
      />

      <Dialog open={commitDialogOpen} onClose={() => setCommitDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create Pull Request</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Commit Message"
            fullWidth
            variant="outlined"
            value={commitMessage}
            onChange={(e) => setCommitMessage(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="PR Title"
            fullWidth
            variant="outlined"
            value={prTitle}
            onChange={(e) => setPrTitle(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="PR Description"
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={prBody}
            onChange={(e) => setPrBody(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCommitDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmitPR} variant="contained" disabled={loading}>
            {loading ? 'Creating...' : 'Create PR'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError('')}
      >
        <Alert severity="error" onClose={() => setError('')}>
          {error}
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!success}
        autoHideDuration={6000}
        onClose={() => setSuccess('')}
      >
        <Alert severity="success" onClose={() => setSuccess('')}>
          {success}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AdminDashboard;
