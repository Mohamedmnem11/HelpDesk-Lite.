# Change Brief - HelpDesk Lite

## Purpose
Add a priority system to support tickets to help teams organize and prioritize tasks based on urgency.

## Expected Behavior
- Users can select priority (Low/Medium/High/Urgent) when creating a ticket
- Tickets display a colored badge showing their priority level
- Users can sort and filter tickets by priority

## Files or Modules Affected
- `models/ticket.py` - Add priority field
- `forms/ticket_form.py` - Add priority dropdown
- `views/ticket_list.py` - Add sorting logic
- `templates/ticket_list.html` - Display priority badge
- `static/css/priority.css` - Priority colors

## Evidence of Success
- All unit tests pass
- UI correctly displays priority badges
- Sorting and filtering work without errors
- Database migration runs successfully