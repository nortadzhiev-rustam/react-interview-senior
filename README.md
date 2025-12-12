# React – Senior Level Interview Task (60–90 min)

## Core Task: Optimistic Updates with Race Condition Handling

Build a social media-style like feature with optimistic updates, rollback on errors, and proper race condition guards.

### Required Features
1. **Like/Unlike Posts**: Toggle like state on posts
2. **Optimistic Updates**: Update UI immediately before API call completes
3. **Error Rollback**: Revert optimistic update if API call fails
4. **Race Condition Guards**: Handle rapid clicks correctly
   - Prevent duplicate requests for the same post
   - Ensure stale responses don't override newer updates
5. **Loading States**: Disable button during request processing
6. **Error Messages**: Display errors via aria-live regions
7. **Success Feedback**: Show success messages accessibly

### Technical Requirements
- Use `useRef` to track pending requests and prevent race conditions
- Implement proper optimistic update pattern:
  1. Update UI optimistically
  2. Make API call
  3. On error: rollback to previous state
  4. On success: keep optimistic update
- Use `useCallback` for memoized event handlers
- Implement proper accessibility (aria-live, aria-label)
- Handle edge cases:
  - Multiple rapid clicks on same post
  - Clicks on different posts simultaneously
  - Network failures and retries

### Follow-up Discussion Questions
Be prepared to discuss:
- Race condition scenarios and solutions
- When to use `useRef` vs `useState`
- Optimistic UI patterns and trade-offs
- Accessibility best practices for dynamic updates
- Error recovery strategies
- Request cancellation and cleanup

## How to Run

Serve the `index.html` file with a dev server:

**Option 1 - Using Vite:**
```bash
npx vite
```

**Option 2 - Using Python:**
```bash
python3 -m http.server 3000
```

**Option 3 - Using Node.js http-server:**
```bash
npx http-server -p 3000
```

Then open your browser to the displayed URL (typically http://localhost:3000).

## Scoring Rubric (10 points total)

### Correctness (0–3 points)
- 3: All features work correctly, properly handles race conditions and edge cases
- 2: Core functionality works, minor issues with edge cases
- 1: Basic optimistic updates work but race conditions not properly handled
- 0: Major functionality broken or optimistic updates not implemented

### React Fundamentals (0–3 points)
- 3: Expert use of hooks, refs, proper patterns for complex async state
- 2: Good understanding but could improve some patterns or optimizations
- 1: Basic understanding, some anti-patterns or inefficiencies
- 0: Significant misunderstandings of advanced React concepts

### Code Quality (0–2 points)
- 2: Excellent code organization, clean, maintainable, handles edge cases
- 1: Functional but could be better organized or cleaner
- 0: Poor organization or significant quality issues

### UX/Accessibility (0–2 points)
- 2: Excellent UX, proper aria-live regions, loading states, error handling
- 1: Basic UX, some accessibility considerations
- 0: Poor UX or accessibility not considered
