import { BlogPost, User } from "@/types";

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    bio: "Tech writer & designer. Passionate about UX and accessibility.",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    email: "marcus@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    bio: "Full-stack developer. Coffee enthusiast. Building the future.",
    createdAt: "2024-02-20T10:00:00Z",
  },
  {
    id: "3",
    name: "Aisha Patel",
    email: "aisha@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha",
    bio: "Product designer | Minimalism advocate | Digital nomad",
    createdAt: "2024-03-10T10:00:00Z",
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    bio: "AI researcher exploring the intersection of creativity and technology",
    createdAt: "2024-01-05T10:00:00Z",
  },
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Art of Minimalist Design: Less is Always More",
    excerpt: "Discover how minimalism can transform your design workflow and create more impactful user experiences.",
    content: `# The Art of Minimalist Design

Minimalism isn't just a trend—it's a philosophy that has shaped some of the most iconic designs of our time. In this comprehensive guide, we'll explore how removing the unnecessary can amplify what truly matters.

## Why Minimalism Works

When we strip away the clutter, we create space for what's important. Users can focus on the content, navigate with ease, and enjoy a cleaner, more sophisticated experience.

### Key Principles:
- **White Space is Your Friend**: Don't be afraid of empty space
- **Typography Matters**: Let your fonts breathe
- **Color with Purpose**: Every color should have meaning
- **Functionality First**: Form follows function

## Implementing Minimalism

Start by auditing your current design. What can be removed without losing functionality? Often, you'll find that less truly is more.`,
    author: mockUsers[2],
    tags: ["Design", "UX", "Minimalism"],
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&q=80",
    likes: 234,
    bookmarks: 89,
    views: 1420,
    createdAt: "2025-01-05T14:30:00Z",
    updatedAt: "2025-01-05T14:30:00Z",
    readTime: 8,
  },
  {
    id: "2",
    title: "Building Scalable React Applications in 2025",
    excerpt: "A deep dive into modern React patterns, state management, and performance optimization techniques.",
    content: `# Building Scalable React Applications

React continues to evolve, and so do the best practices for building large-scale applications. Let's explore the latest patterns that will keep your codebase maintainable and performant.

## Architecture Matters

A well-architected React application can scale from prototype to production without major refactoring. Here's how to set yourself up for success from day one.

### Component Structure
- Feature-based organization
- Atomic design principles
- Shared component libraries

### State Management in 2025
The landscape has changed. We now have Server Components, Actions, and improved context APIs. Choose the right tool for the job.

## Performance Optimization

- Code splitting with React.lazy
- Memoization strategies
- Virtual scrolling for large lists
- Image optimization with Next.js

Remember: premature optimization is the root of all evil. Profile first, optimize second.`,
    author: mockUsers[1],
    tags: ["React", "JavaScript", "Web Development"],
    category: "Development",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    likes: 567,
    bookmarks: 203,
    views: 3240,
    createdAt: "2025-01-07T09:15:00Z",
    updatedAt: "2025-01-07T09:15:00Z",
    readTime: 12,
  },
  {
    id: "3",
    title: "The Future of AI in Creative Industries",
    excerpt: "How artificial intelligence is reshaping creativity, and why human artists are more important than ever.",
    content: `# The Future of AI in Creative Industries

AI tools like DALL-E, Midjourney, and GPT-4 have sparked intense debates about the role of technology in creative work. But the reality is more nuanced than you might think.

## AI as a Tool, Not a Replacement

The best creative work happens when humans and AI collaborate. AI can handle the tedious parts, freeing creators to focus on vision, emotion, and storytelling.

### Current Applications
- Concept generation and ideation
- Rapid prototyping
- Iteration and variation
- Accessibility improvements

## The Human Element

What AI can't replicate (yet) is lived experience, cultural context, emotional intelligence, and the ability to break rules intentionally.

### Skills That Matter More Than Ever:
1. Critical thinking
2. Emotional intelligence
3. Cultural awareness
4. Strategic vision
5. Ethical judgment

## Looking Ahead

The creatives who thrive will be those who embrace AI as a powerful collaborator while doubling down on uniquely human capabilities.`,
    author: mockUsers[3],
    tags: ["AI", "Creativity", "Technology", "Future"],
    category: "Technology",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    likes: 892,
    bookmarks: 401,
    views: 5120,
    createdAt: "2025-01-06T16:45:00Z",
    updatedAt: "2025-01-06T16:45:00Z",
    readTime: 10,
  },
  {
    id: "4",
    title: "Mastering TypeScript: From Beginner to Advanced",
    excerpt: "Level up your TypeScript skills with practical examples and real-world patterns.",
    content: `# Mastering TypeScript

TypeScript has become the standard for building robust JavaScript applications. Let's explore advanced patterns that will make your code more maintainable and type-safe.

## Advanced Types

Generic constraints, conditional types, and mapped types unlock powerful patterns for creating flexible, reusable code.

\`\`\`typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
\`\`\`

## Type Guards and Narrowing

Learn to work with TypeScript's type system, not against it.

## Best Practices

- Prefer interfaces for public APIs
- Use enums sparingly
- Leverage utility types
- Write readable type definitions`,
    author: mockUsers[0],
    tags: ["TypeScript", "JavaScript", "Programming"],
    category: "Development",
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    likes: 445,
    bookmarks: 178,
    views: 2340,
    createdAt: "2025-01-04T11:20:00Z",
    updatedAt: "2025-01-04T11:20:00Z",
    readTime: 15,
  },
  {
    id: "5",
    title: "The Psychology of Color in User Interfaces",
    excerpt: "Understanding how color choices impact user behavior and emotional responses in digital products.",
    content: `# The Psychology of Color in UI Design

Color is one of the most powerful tools in a designer's arsenal. It can evoke emotions, guide attention, and even influence decision-making.

## Color Theory Basics

Understanding the color wheel, complementary colors, and color harmony is essential for creating visually appealing interfaces.

## Emotional Associations

- **Blue**: Trust, stability, professionalism
- **Red**: Urgency, passion, excitement
- **Green**: Growth, health, success
- **Purple**: Creativity, luxury, wisdom
- **Yellow**: Optimism, warmth, caution

## Accessibility Considerations

Always ensure sufficient contrast ratios (WCAG 2.1 guidelines recommend 4.5:1 for normal text).

## Cultural Context

Colors have different meanings across cultures. Research your audience before making final decisions.`,
    author: mockUsers[2],
    tags: ["Design", "UX", "Psychology", "Color Theory"],
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80",
    likes: 678,
    bookmarks: 245,
    views: 4120,
    createdAt: "2025-01-03T13:00:00Z",
    updatedAt: "2025-01-03T13:00:00Z",
    readTime: 9,
  },
  {
    id: "6",
    title: "Building Your Personal Brand as a Developer",
    excerpt: "Practical strategies for growing your professional presence and standing out in a crowded field.",
    content: `# Building Your Personal Brand

In today's competitive tech landscape, having strong technical skills isn't enough. Your personal brand can open doors to opportunities you didn't know existed.

## Why Personal Branding Matters

Whether you're looking for jobs, clients, or collaborators, your online presence is often the first impression you make.

## Start With Your Story

What makes you unique? What problems do you solve? What's your perspective?

### Key Platforms:
- **GitHub**: Showcase your code
- **Twitter/X**: Share insights and connect
- **LinkedIn**: Professional networking
- **Personal blog**: Long-form thought leadership

## Consistency is Key

Post regularly, engage authentically, and provide value to your community.

## Quality Over Quantity

One thoughtful blog post beats ten shallow tweets. Focus on depth and authenticity.`,
    author: mockUsers[1],
    tags: ["Career", "Personal Development", "Marketing"],
    category: "Career",
    coverImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    likes: 523,
    bookmarks: 312,
    views: 2890,
    createdAt: "2025-01-02T10:30:00Z",
    updatedAt: "2025-01-02T10:30:00Z",
    readTime: 7,
  },
  {
    id: "7",
    title: "Remote Work Revolution: Staying Productive Anywhere",
    excerpt: "Master the art of remote work with proven techniques for productivity, communication, and work-life balance.",
    content: `# The Remote Work Revolution

Remote work is no longer a perk—it's the new normal. Here's how to thrive in a distributed work environment while maintaining your sanity and productivity.

## Creating Your Ideal Workspace

Your environment shapes your productivity. Invest in a dedicated workspace that separates work from personal life.

### Essential Elements:
- Ergonomic desk and chair
- Quality lighting (natural + task)
- Minimal distractions
- Reliable internet connection
- Noise-canceling headphones

## Time Management Strategies

Without the structure of an office, you need to create your own rituals and routines.

### The Pomodoro Technique
Work in focused 25-minute blocks with 5-minute breaks. After four pomodoros, take a longer 15-30 minute break.

### Time Blocking
Schedule specific times for deep work, meetings, and personal time. Treat these blocks as non-negotiable.

## Staying Connected

Remote doesn't mean isolated. Build strong relationships with your team through intentional communication.

## Setting Boundaries

The biggest challenge of remote work? Knowing when to stop. Set clear work hours and stick to them.`,
    author: mockUsers[0],
    tags: ["Productivity", "Remote Work", "Career"],
    category: "Productivity",
    coverImage: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=800&q=80",
    likes: 734,
    bookmarks: 289,
    views: 4560,
    createdAt: "2025-01-01T08:00:00Z",
    updatedAt: "2025-01-01T08:00:00Z",
    readTime: 11,
  },
  {
    id: "8",
    title: "CSS Grid vs Flexbox: When to Use What",
    excerpt: "A comprehensive guide to choosing the right layout system for your web projects.",
    content: `# CSS Grid vs Flexbox: The Ultimate Guide

Both CSS Grid and Flexbox are powerful layout tools, but they excel in different scenarios. Let's break down when to use each.

## Flexbox: The One-Dimensional Layout King

Flexbox is perfect for laying out items in a single direction—either horizontally or vertically.

### Best Use Cases:
- Navigation bars
- Card layouts
- Centering elements
- Distributing space between items
- Small-scale layouts

### Key Properties:
- justify-content
- align-items
- flex-direction
- flex-wrap

## CSS Grid: The Two-Dimensional Powerhouse

Grid shines when you need to control both rows and columns simultaneously.

### Best Use Cases:
- Page layouts
- Complex card grids
- Dashboard layouts
- Magazine-style designs
- Large-scale layouts

### Key Properties:
- grid-template-columns
- grid-template-rows
- grid-gap
- grid-area

## Can You Use Both?

Absolutely! Grid for the overall page layout, Flexbox for components within those grid areas.

## Modern Best Practices

With broad browser support, there's no reason not to use both. Start with Grid for major layout sections, then use Flexbox for fine-tuning alignment and distribution within those sections.`,
    author: mockUsers[0],
    tags: ["CSS", "Web Development", "Frontend"],
    category: "Development",
    coverImage: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80",
    likes: 612,
    bookmarks: 267,
    views: 3780,
    createdAt: "2024-12-30T14:15:00Z",
    updatedAt: "2024-12-30T14:15:00Z",
    readTime: 10,
  },
  {
    id: "9",
    title: "Writing Better Commit Messages",
    excerpt: "Transform your git history from cryptic notes into a valuable project timeline with these simple conventions.",
    content: `# Writing Better Commit Messages

Your git history tells the story of your project. Make it a story worth reading.

## Why Commit Messages Matter

Six months from now, you'll be grateful for clear, descriptive commit messages. Your teammates will thank you even sooner.

## The Conventional Commits Standard

Start your commit message with a type:

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Formatting, missing semicolons, etc.
- **refactor**: Code changes that neither fix bugs nor add features
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

## The Perfect Commit Message Format

\`\`\`
type(scope): subject

body

footer
\`\`\`

### Example:
\`\`\`
feat(auth): add password reset functionality

Implements email-based password reset flow with token expiration.
Users can now request a reset link that expires after 1 hour.

Closes #234
\`\`\`

## Writing the Subject Line

- Keep it under 50 characters
- Use imperative mood ("add" not "added")
- Don't end with a period
- Capitalize the first letter

## The Body (Optional)

Explain the "why" not the "what". The code shows what changed—the commit message should explain why.

## Pro Tips

- Commit early, commit often
- One logical change per commit
- Review your diff before committing
- Use git commit --amend sparingly`,
    author: mockUsers[1],
    tags: ["Git", "Best Practices", "Development"],
    category: "Development",
    coverImage: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&q=80",
    likes: 489,
    bookmarks: 201,
    views: 2940,
    createdAt: "2024-12-29T16:30:00Z",
    updatedAt: "2024-12-29T16:30:00Z",
    readTime: 8,
  },
  {
    id: "10",
    title: "The Art of Technical Writing",
    excerpt: "Learn how to create clear, concise documentation that developers will actually want to read.",
    content: `# The Art of Technical Writing

Good documentation is like good code—it's clear, maintainable, and helps others understand complex concepts quickly.

## Know Your Audience

Are you writing for beginners or experts? Adjust your language and depth accordingly.

## Structure Matters

Every good technical document follows a similar pattern:

1. **Introduction**: What is this about?
2. **Why it matters**: The motivation
3. **How it works**: The details
4. **Examples**: Show, don't just tell
5. **Common pitfalls**: Help readers avoid mistakes
6. **Next steps**: Where to go from here

## Writing Style

- Use active voice
- Keep sentences short
- Break up walls of text
- Use headings liberally
- Add code examples
- Include screenshots when helpful

## Code Examples

Always provide working code examples. Nothing frustrates developers more than examples that don't run.

\`\`\`javascript
// Good: Complete, runnable example
function fetchUser(id) {
  return fetch(\`/api/users/\${id}\`)
    .then(res => res.json())
    .catch(err => console.error('Error:', err));
}
\`\`\`

## The README is Your First Impression

A great README includes:
- What the project does
- Why it exists
- How to install it
- Quick start guide
- API reference
- Contributing guidelines

## Keep It Updated

Outdated documentation is worse than no documentation. Set reminders to review and update your docs regularly.`,
    author: mockUsers[0],
    tags: ["Writing", "Documentation", "Development"],
    category: "Writing",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    likes: 567,
    bookmarks: 234,
    views: 3210,
    createdAt: "2024-12-28T11:00:00Z",
    updatedAt: "2024-12-28T11:00:00Z",
    readTime: 9,
  },
  {
    id: "11",
    title: "Debugging Like a Pro: Tools and Techniques",
    excerpt: "Master the art of finding and fixing bugs efficiently with these proven debugging strategies.",
    content: `# Debugging Like a Pro

Every developer spends significant time debugging. The difference between good and great developers often comes down to debugging efficiency.

## The Debugging Mindset

Approach bugs methodically, not frantically. Slow down, read the error message, and form a hypothesis.

## Essential Debugging Tools

### Browser DevTools
- Console for logging
- Debugger for breakpoints
- Network tab for API calls
- Performance profiler
- React/Vue DevTools

### VS Code Debugging
Set breakpoints directly in your editor. Use the debug console to evaluate expressions in context.

## The Scientific Method

1. **Observe**: What's actually happening?
2. **Hypothesize**: What might cause this?
3. **Test**: Does the fix work?
4. **Iterate**: If not, form a new hypothesis

## Common Debugging Techniques

### Console Logging (The Classic)
Sometimes the simplest approach is the best. Strategic console.logs can quickly narrow down issues.

### Binary Search Debugging
Comment out half your code. Does the bug still occur? You've narrowed down where to look by 50%.

### Rubber Duck Debugging
Explain the problem out loud (even to an inanimate object). Often, articulating the issue reveals the solution.

## Prevention is Better Than Cure

- Write tests
- Use TypeScript
- Enable strict linting
- Add error boundaries
- Use proper error handling

## When You're Stuck

- Take a break
- Ask for help
- Search GitHub issues
- Check Stack Overflow
- Read the documentation again`,
    author: mockUsers[1],
    tags: ["Debugging", "Development", "Best Practices"],
    category: "Development",
    coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    likes: 723,
    bookmarks: 312,
    views: 4890,
    createdAt: "2024-12-27T09:45:00Z",
    updatedAt: "2024-12-27T09:45:00Z",
    readTime: 12,
  },
  {
    id: "12",
    title: "Design Systems: Building Consistent UIs at Scale",
    excerpt: "Create a design system that scales with your product and keeps your UI consistent across teams.",
    content: `# Design Systems: The Foundation of Great Products

A design system is more than a component library—it's a shared language that keeps your product cohesive as it grows.

## What is a Design System?

Think of it as the DNA of your product: colors, typography, spacing, components, and the principles that govern how they work together.

## Core Components

### Design Tokens
The atomic values that define your system:
- Colors (primary, secondary, semantic)
- Typography scale
- Spacing system
- Border radius values
- Shadow definitions

### Component Library
Reusable UI components built on your design tokens:
- Buttons
- Forms
- Cards
- Navigation
- Modals

### Documentation
Clear guidelines on when and how to use each component.

## Benefits of a Design System

- **Consistency**: Every screen feels like part of the same product
- **Efficiency**: Stop reinventing the wheel
- **Quality**: Shared components get more attention and testing
- **Scalability**: New team members can ramp up quickly

## Building Your First Design System

Start small. Begin with:
1. Color palette
2. Typography scale
3. Common components (Button, Input)
4. Clear documentation

## Popular Design Systems to Study

- Material Design (Google)
- Human Interface Guidelines (Apple)
- Polaris (Shopify)
- Carbon (IBM)

## Maintaining Your Design System

A design system is a living thing. Review and update it regularly based on product needs and user feedback.`,
    author: mockUsers[2],
    tags: ["Design", "UI", "Design Systems"],
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    likes: 834,
    bookmarks: 401,
    views: 5670,
    createdAt: "2024-12-26T13:20:00Z",
    updatedAt: "2024-12-26T13:20:00Z",
    readTime: 10,
  },
];

export const categories = [
  "All",
  "Design",
  "Development",
  "Technology",
  "Career",
  "Productivity",
  "Writing",
];
