import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Autocomplete,
  Chip,
  Box,
  Typography,
} from '@mui/material';
import type { FAQItem } from '../types/faq';

interface FAQEditorProps {
  open: boolean;
  faq: FAQItem | null;
  onSave: (faq: FAQItem) => void;
  onClose: () => void;
  existingCategories: string[];
}

const FAQEditor: React.FC<FAQEditorProps> = ({
  open,
  faq,
  onSave,
  onClose,
  existingCategories,
}) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (faq) {
      setQuestion(faq.question);
      setAnswer(faq.answer);
      setCategory(faq.category);
      setTags(faq.tags || []);
    } else {
      setQuestion('');
      setAnswer('');
      setCategory('');
      setTags([]);
    }
    setTagInput('');
  }, [faq, open]);

  const handleSave = () => {
    if (!question.trim() || !answer.trim() || !category.trim()) {
      return;
    }

    const faqData: FAQItem = {
      id: faq?.id || 0, // Will be set by parent component for new FAQs
      question: question.trim(),
      answer: answer.trim(),
      category: category.trim(),
      tags: tags.length > 0 ? tags : undefined,
      createdAt: faq?.createdAt,
      updatedAt: faq?.updatedAt,
    };

    onSave(faqData);
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleTagInputKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddTag();
    }
  };

  const isValid = question.trim() && answer.trim() && category.trim();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {faq ? 'Edit FAQ' : 'Add New FAQ'}
      </DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Question"
          fullWidth
          variant="outlined"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          sx={{ mb: 2 }}
          required
        />
        
        <TextField
          margin="dense"
          label="Answer"
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          sx={{ mb: 2 }}
          required
        />

        <Autocomplete
          freeSolo
          options={existingCategories}
          value={category}
          onInputChange={(_, newValue) => setCategory(newValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Category"
              variant="outlined"
              required
              sx={{ mb: 2 }}
            />
          )}
        />

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Tags (optional)
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
            {tags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                onDelete={() => handleRemoveTag(tag)}
                size="small"
              />
            ))}
          </Box>
          <TextField
            size="small"
            label="Add tag"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={handleTagInputKeyPress}
            onBlur={handleAddTag}
            sx={{ width: 200 }}
          />
        </Box>

        {faq && (
          <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {faq.createdAt && `Created: ${new Date(faq.createdAt).toLocaleString()}`}
              {faq.updatedAt && ` | Last updated: ${new Date(faq.updatedAt).toLocaleString()}`}
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" disabled={!isValid}>
          {faq ? 'Update' : 'Add'} FAQ
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FAQEditor;
