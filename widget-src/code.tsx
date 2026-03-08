const { widget } = figma
const { useSyncedState, usePropertyMenu, AutoLayout, Text, Ellipse, Input, SVG } = widget


// ==================== TYPES & INTERFACES ====================

interface Vote {
  userId: string
  userName: string
  userColor: string
  emoji: string
  weight: number
  timestamp: number
}

interface EmojiConfig {
  emoji: string
  weight: number
  category: 'positive' | 'negative' | 'neutral'
  tier: number
}

// ==================== EMOJI CONFIGURATION ====================

const EMOJI_CONFIG: EmojiConfig[] = [
  // Positive Tier 1 (900-1000)
  { emoji: '🔥', weight: 950, category: 'positive', tier: 1 },
  { emoji: '💯', weight: 1000, category: 'positive', tier: 1 },
  { emoji: '❤️', weight: 975, category: 'positive', tier: 1 },
  { emoji: '✨', weight: 925, category: 'positive', tier: 1 },
  { emoji: '🚀', weight: 980, category: 'positive', tier: 1 },
  
  // Positive Tier 2 (600-800)
  { emoji: '👍', weight: 700, category: 'positive', tier: 2 },
  { emoji: '😍', weight: 750, category: 'positive', tier: 2 },
  { emoji: '🎯', weight: 800, category: 'positive', tier: 2 },
  { emoji: '⭐', weight: 650, category: 'positive', tier: 2 },
  { emoji: '🙌', weight: 600, category: 'positive', tier: 2 },
  
  // Positive Tier 3 (400-550)
  { emoji: '✅', weight: 500, category: 'positive', tier: 3 },
  { emoji: '👌', weight: 450, category: 'positive', tier: 3 },
  { emoji: '🤔', weight: 400, category: 'positive', tier: 3 },
  { emoji: '💡', weight: 550, category: 'positive', tier: 3 },
  { emoji: '😊', weight: 475, category: 'positive', tier: 3 },
  
  // Negative Tier 1 (-900 to -1000)
  { emoji: '🚫', weight: -950, category: 'negative', tier: 1 },
  { emoji: '❌', weight: -1000, category: 'negative', tier: 1 },
  { emoji: '💔', weight: -975, category: 'negative', tier: 1 },
  { emoji: '🛑', weight: -925, category: 'negative', tier: 1 },
  { emoji: '👎', weight: -980, category: 'negative', tier: 1 },
  
  // Negative Tier 2 (-600 to -800)
  { emoji: '😠', weight: -700, category: 'negative', tier: 2 },
  { emoji: '🤮', weight: -750, category: 'negative', tier: 2 },
  { emoji: '😤', weight: -800, category: 'negative', tier: 2 },
  { emoji: '🔴', weight: -650, category: 'negative', tier: 2 },
  { emoji: '😡', weight: -600, category: 'negative', tier: 2 },
  
  // Negative Tier 3 (-400 to -550)
  { emoji: '⚠️', weight: -500, category: 'negative', tier: 3 },
  { emoji: '🤨', weight: -450, category: 'negative', tier: 3 },
  { emoji: '😕', weight: -400, category: 'negative', tier: 3 },
  { emoji: '🙅', weight: -550, category: 'negative', tier: 3 },
  { emoji: '😐', weight: -475, category: 'negative', tier: 3 },
  
  // Neutral (0 weight)
  { emoji: '❓', weight: 0, category: 'neutral', tier: 0 },
  { emoji: '🤷', weight: 0, category: 'neutral', tier: 0 },
  { emoji: '👀', weight: 0, category: 'neutral', tier: 0 },
  { emoji: '📝', weight: 0, category: 'neutral', tier: 0 },
  { emoji: '🧐', weight: 0, category: 'neutral', tier: 0 },
]

const POSITIVE_EMOJIS = EMOJI_CONFIG.filter(e => e.category === 'positive')
const NEGATIVE_EMOJIS = EMOJI_CONFIG.filter(e => e.category === 'negative')
const NEUTRAL_EMOJIS = EMOJI_CONFIG.filter(e => e.category === 'neutral')

// ==================== DESIGN TOKENS ====================

const COLORS = {
  // Primary - Deep blue accent
  primary: {
    main: '#4C6FFF',      // Primary accent
    light: '#6B86FF',     // Lighter accent
    lighter: '#1B2140',   // Dark accent background
    dark: '#3E5BF2',      // Darker accent
  },
  
  // Neutrals - Dark UI
  neutral: {
    white: '#FFFFFF',
    gray50: '#0F1117',    // Base background
    gray100: '#151A26',   // Surface
    gray200: '#1F2636',   // Borders
    gray300: '#2B3345',   // Dividers
    gray400: '#4B5563',   // Placeholder text
    gray500: '#6B7280',   // Secondary text
    gray600: '#9CA3AF',   // Body text
    gray700: '#D1D5DB',   // Primary text
    gray900: '#F3F4F6',   // Headings
  },
  
  // Semantic Colors
  success: '#22C55E',     // Green for positive feedback
  error: '#F87171',       // Red for negative feedback
  warning: '#F59E0B',     // Yellow for warnings
  
  // Preference bar gradient
  negative: '#B91C1C',          // Deep red
  neutralPreference: '#D97706', // Deep amber
  positive: '#15803D',          // Deep green
}

// Light mode colors (inverse of dark theme)
const LIGHT_COLORS = {
  // Primary - Same as dark mode for brand consistency
  primary: {
    main: '#4C6FFF',      // Primary accent
    light: '#6B86FF',     // Lighter accent
    lighter: '#E8EDFF',   // Light accent background (inverse of dark)
    dark: '#3E5BF2',      // Darker accent
  },
  
  // Neutrals - Light UI
  neutral: {
    white: '#FFFFFF',
    gray50: '#FFFFFF',    // Base background (inverse)
    gray100: '#F9FAFB',   // Surface (inverse)
    gray200: '#E5E7EB',   // Borders (inverse)
    gray300: '#D1D5DB',   // Dividers (inverse)
    gray400: '#9CA3AF',   // Placeholder text
    gray500: '#6B7280',   // Secondary text (same)
    gray600: '#4B5563',   // Body text (inverse)
    gray700: '#374151',   // Primary text (inverse)
    gray900: '#111827',   // Headings (inverse)
  },
  
  // Semantic Colors (same)
  success: '#22C55E',     // Green for positive feedback
  error: '#F87171',       // Red for negative feedback
  warning: '#F59E0B',     // Yellow for warnings
  
  // Preference bar gradient (same)
  negative: '#B91C1C',          // Deep red
  neutralPreference: '#D97706', // Deep amber
  positive: '#15803D',          // Deep green
}

// Theme type
type Theme = 'light' | 'dark'

// Get theme colors based on current theme
function getThemeColors(theme: Theme | string | undefined): typeof COLORS {
  if (theme === 'light') {
    return LIGHT_COLORS
  }
  return COLORS // Default to dark mode
}

const TYPOGRAPHY = {
  family: 'Figtree',
  // Font sizes
  heading: {
    xl: 26,      // Main widget title
    lg: 22,      // Section headers
    md: 18,      // Sub-headers
  },
  body: {
    lg: 16,      // Large body text
    md: 14,      // Default body
    sm: 13,      // Small text
    xs: 11,      // Tiny text
  },
  
  // Font weights
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
}

const SPACING = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 30,
  xxxl: 40,
}

const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,  // For circular elements
}

const SHADOWS = {
  sm: {
    type: 'drop-shadow' as const,
    color: { r: 0, g: 0, b: 0, a: 0.2 },
    offset: { x: 0, y: 1 },
    blur: 4,
  },
  md: {
    type: 'drop-shadow' as const,
    color: { r: 0, g: 0, b: 0, a: 0.28 },
    offset: { x: 0, y: 4 },
    blur: 12,
  },
  lg: {
    type: 'drop-shadow' as const,
    color: { r: 0, g: 0, b: 0, a: 0.35 },
    offset: { x: 0, y: 8 },
    blur: 24,
  },
}

function getEmojiWeight(emoji: string): number {
  const config = EMOJI_CONFIG.find(e => e.emoji === emoji)
  return config ? config.weight : 0
}

// ==================== HELPER FUNCTIONS ====================

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return name.substring(0, 2).toUpperCase()
}

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

function rgb01ToHex(color: { r: number; g: number; b: number }): string {
  const r = Number.isFinite(color.r) ? Math.round(color.r * 255) : 128
  const g = Number.isFinite(color.g) ? Math.round(color.g * 255) : 128
  const b = Number.isFinite(color.b) ? Math.round(color.b * 255) : 128
  const clamp = (n: number) => Math.max(0, Math.min(255, n))
  const to2 = (n: number) => clamp(n).toString(16).padStart(2, '0')
  return `#${to2(r)}${to2(g)}${to2(b)}`
}

// Backup color palette (vibrant colors similar to Figma's default user colors)
const BACKUP_COLORS = [
  '#4C6FFF', // Blue
  '#3B82F6', // Blue (Sky)
  '#EC4899', // Pink
  '#F59E0B', // Amber
  '#10B981', // Green
  '#06B6D4', // Cyan
  '#EF4444', // Red
  '#F97316', // Orange
  '#2563EB', // Blue (Darker)
  '#14B8A6', // Teal
  '#60A5FA', // Blue (Light)
  '#E11D48', // Rose
]

// Get user color: use Figma color if available, otherwise generate deterministic color from userId
function getUserColor(userId: string, figmaColor?: string): string {
  // First priority: use Figma's assigned color if available (and not purple)
  if (figmaColor && figmaColor !== '#808080') {
    // Check if it's a purple color - if so, regenerate from userId
    const purpleColors = ['#8B5CF6', '#A855F7', '#6366F1', '#9333EA', '#7C3AED']
    if (purpleColors.includes(figmaColor.toUpperCase())) {
      // Regenerate from userId instead
      const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      const colorIndex = hash % BACKUP_COLORS.length
      return BACKUP_COLORS[colorIndex]
    }
    return figmaColor
  }
  
  // Second priority: generate deterministic color from userId
  const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const colorIndex = hash % BACKUP_COLORS.length
  return BACKUP_COLORS[colorIndex]
}

// Calculate maximum positive weight (sum of all positive emoji weights)
function getMaxPositiveWeight(): number {
  return EMOJI_CONFIG
    .filter(config => config.category === 'positive')
    .reduce((sum, config) => sum + config.weight, 0)
}

// Calculate current positive vote weight (sum of all positive vote weights)
function calculatePositiveWeight(votes: Vote[]): number {
  return votes
    .filter(vote => vote.weight > 0)
    .reduce((sum, vote) => sum + vote.weight, 0)
}

// Calculate absolute negative vote weight (sum of absolute weights where weight < 0)
function calculateNegativeWeightAbs(votes: Vote[]): number {
  return votes
    .filter(vote => vote.weight < 0)
    .reduce((sum, vote) => sum + Math.abs(vote.weight), 0)
}

// Generate gradient color from red (0%) to amber (50%) to green (100%)
function getGradientColor(percentage: number): string {
  // Clamp percentage between 0 and 100
  const pct = Math.max(0, Math.min(100, percentage))
  
  // Define color stops (darker palette)
  // Red at 0%: #B91C1C
  // Amber at 50%: #D97706
  // Green at 100%: #15803D
  
  let r: number, g: number, b: number
  
  if (pct <= 50) {
    // Interpolate between red and amber
    const t = pct / 50
    r = Math.round(185 + (217 - 185) * t) // 185 (B9) to 217 (D9)
    g = Math.round(28 + (119 - 28) * t)   // 28 (1C) to 119 (77)
    b = Math.round(28 + (6 - 28) * t)     // 28 (1C) to 6 (06)
  } else {
    // Interpolate between amber and green
    const t = (pct - 50) / 50
    r = Math.round(217 + (21 - 217) * t)  // 217 (D9) to 21 (15)
    g = Math.round(119 + (128 - 119) * t) // 119 (77) to 128 (80)
    b = Math.round(6 + (61 - 6) * t)      // 6 (06) to 61 (3D)
  }
  
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

// ==================== MAIN WIDGET ====================

function Widget() {
  // Synced state
  const [variantName, setVariantName] = useSyncedState('variantName', 'Variant 1')
  const [votes, setVotes] = useSyncedState<Vote[]>('votes', [])
  const [creatorId, setCreatorId] = useSyncedState('creatorId', '')
  const [votesEnabled, setVotesEnabled] = useSyncedState('votesEnabled', true)
  const [showEmojiPicker, setShowEmojiPicker] = useSyncedState('showEmojiPicker', false)
  const [emojiSearchQuery, setEmojiSearchQuery] = useSyncedState('emojiSearchQuery', '')
  
  // Theme state (shared across all widget instances)
  const [theme, setTheme] = useSyncedState<Theme>('globalTheme', 'dark')
  const colors = getThemeColors(theme || 'dark')
  
  // User state - single source of truth
  const [currentUserId, setCurrentUserId] = useSyncedState('currentUserId', '')
  const [currentUserName, setCurrentUserName] = useSyncedState('currentUserName', '')
  const [currentUserColor, setCurrentUserColor] = useSyncedState('currentUserColor', '#808080')

  // Initialize user info once - single source of truth
  // This can be called safely from event handlers; it writes to synced state
  function initializeUserInfo() {
    try {
      if (typeof figma !== 'undefined' && figma.currentUser) {
        const user = figma.currentUser
        const userId = user.id || 'anonymous'
        const userName = user.name || 'Anonymous'
        let figmaColor: string | undefined = undefined
        
        if (user.color && typeof user.color === 'object' && 'r' in user.color && 'g' in user.color && 'b' in user.color) {
          const c = user.color as { r: number; g: number; b: number }
          if (typeof c.r === 'number' && typeof c.g === 'number' && typeof c.b === 'number') {
            figmaColor = rgb01ToHex({ r: c.r, g: c.g, b: c.b })
          }
        }
        
        const userColor = getUserColor(userId, figmaColor)
        
        setCurrentUserId(userId)
        setCurrentUserName(userName)
        setCurrentUserColor(userColor)
      }
    } catch (e) {
      console.error('Error initializing user:', e)
    }
  }

  // Get live user context (event handlers only)
  function getLiveUserContext() {
    let userId = currentUserId || 'anonymous'
    let userName = currentUserName || 'Anonymous'
    let userColor = currentUserColor || getUserColor('anonymous')

    try {
      if (typeof figma !== 'undefined' && figma.currentUser) {
        const user = figma.currentUser
        userId = user.id || 'anonymous'
        userName = user.name || 'Anonymous'
        let figmaColor: string | undefined = undefined

        if (user.color && typeof user.color === 'object' && 'r' in user.color && 'g' in user.color && 'b' in user.color) {
          const c = user.color as { r: number; g: number; b: number }
          if (typeof c.r === 'number' && typeof c.g === 'number' && typeof c.b === 'number') {
            figmaColor = rgb01ToHex({ r: c.r, g: c.g, b: c.b })
          }
        }
        userColor = getUserColor(userId, figmaColor)

        // Persist latest user info for future use
        setCurrentUserId(userId)
        setCurrentUserName(userName)
        setCurrentUserColor(userColor)
      }
    } catch (e) {
      console.error('Error getting live user context:', e)
    }

    return { userId, userName, userColor }
  }

  // ==================== VOTING LOGIC ====================

  function handleVote(emoji: string) {
    try {
      // Get live user context (event handler)
      const { userId, userName, userColor } = getLiveUserContext()
      
      // Initialize creator on first vote
      if (!creatorId) {
        setCreatorId(userId)
      }

      // Find existing vote from this user for this emoji
      const existingVoteIndex = votes.findIndex(
        (        v: { userId: any; emoji: string }) => v.userId === userId && v.emoji === emoji
      )

      if (existingVoteIndex >= 0) {
        // Remove vote (toggle off)
        const newVotes = [...votes]
        newVotes.splice(existingVoteIndex, 1)
        setVotes(newVotes)
      } else {
        // Add vote - allow multiple votes from same user on different emojis
        const weight = getEmojiWeight(emoji)
        const newVote: Vote = {
          userId,
          userName,
          userColor,
          emoji,
          weight,
          timestamp: Date.now(),
        }
        const updatedVotes = [...votes, newVote]
        setVotes(updatedVotes)
      }
    } catch (error) {
      // Log error silently
      console.error('Vote error:', error)
    }
  }

  function calculateTotalWeight(): number {
    return votes.reduce((sum: any, vote: { weight: any }) => sum + vote.weight, 0)
  }

  function getUniqueUserCount(): number {
    // Count unique users who have voted
    const uniqueUsers = new Set<string>()
    votes.forEach((vote: { userId: string }) => {
      uniqueUsers.add(vote.userId)
    })
    return uniqueUsers.size
  }

  function getTopVoters(): Vote[] {
    // Get unique users, keeping their most recent vote
    const userVotes = new Map<string, Vote>()
    votes.forEach((vote: Vote) => {
      const existing = userVotes.get(vote.userId)
      if (!existing || vote.timestamp > existing.timestamp) {
        userVotes.set(vote.userId, vote)
      }
    })
    
    // Sort by timestamp (most recent first) and take top 2
    return Array.from(userVotes.values())
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 2)
  }

  function resetVotes(userId: string) {
    // Remove only votes from the current user
    const remainingVotes = votes.filter((vote: Vote) => vote.userId !== userId)
    setVotes(remainingVotes)
    
    // If no votes remain, clear the creator ID as well
    if (remainingVotes.length === 0 && creatorId === userId) {
      setCreatorId('')
    }
  }

  // Get all unique voter names as comma-separated string
  function getAllVoterNames(): string {
    const userVotes = new Map<string, Vote>()
    votes.forEach((vote: Vote) => {
      const existing = userVotes.get(vote.userId)
      if (!existing || vote.timestamp > existing.timestamp) {
        userVotes.set(vote.userId, vote)
      }
    })
    
    const voterNames = Array.from(userVotes.values())
      .sort((a, b) => b.timestamp - a.timestamp)
      .map(vote => vote.userName)
    
    return voterNames.join(', ')
  }

  // Get unique emojis that have been voted on
  function getVotedEmojis(): string[] {
    const emojiSet = new Set<string>()
    votes.forEach((vote: { emoji: string }) => emojiSet.add(vote.emoji))
    return Array.from(emojiSet)
  }

  // Filter emojis based on search query
  function getFilteredEmojis(): EmojiConfig[] {
    if (!emojiSearchQuery || !emojiSearchQuery.trim()) {
      return EMOJI_CONFIG
    }
    const query = emojiSearchQuery.toLowerCase().trim()
    if (!query) {
      return EMOJI_CONFIG
    }
    
    // Create a simple emoji name mapping for better search
    const emojiNames: Record<string, string[]> = {
      '🔥': ['fire', 'flame', 'hot'],
      '💯': ['100', 'hundred', 'perfect'],
      '❤️': ['heart', 'love', 'red'],
      '✨': ['sparkle', 'star', 'sparkles'],
      '🚀': ['rocket', 'launch', 'fast'],
      '👍': ['thumbs', 'up', 'like', 'good'],
      '😍': ['heart', 'eyes', 'love', 'smile'],
      '🎯': ['target', 'bullseye', 'goal'],
      '⭐': ['star'],
      '🙌': ['hands', 'raise', 'celebrate'],
      '✅': ['check', 'tick', 'yes', 'correct'],
      '👌': ['ok', 'good', 'perfect'],
      '🤔': ['think', 'thinking'],
      '💡': ['light', 'bulb', 'idea'],
      '😊': ['smile', 'happy'],
      '🚫': ['no', 'forbidden', 'block'],
      '❌': ['x', 'cross', 'wrong', 'no'],
      '💔': ['broken', 'heart', 'sad'],
      '🛑': ['stop'],
      '👎': ['thumbs', 'down', 'dislike'],
      '😠': ['angry', 'mad'],
      '🤮': ['vomit', 'sick'],
      '😤': ['steam', 'angry', 'proud'],
      '🔴': ['red', 'circle'],
      '😡': ['angry', 'pouting'],
      '⚠️': ['warning', 'alert'],
      '🤨': ['eyebrow', 'suspicious'],
      '😕': ['sad', 'confused'],
      '🙅': ['no', 'stop', 'person'],
      '😐': ['neutral', 'flat'],
      '❓': ['question', 'what'],
      '🤷': ['shrug', 'dunno'],
      '👀': ['eyes', 'look'],
      '📝': ['memo', 'note', 'write'],
      '🧐': ['monocle', 'investigate'],
    }
    
    return EMOJI_CONFIG.filter(emojiConfig => {
      // Search by emoji character itself
      if (emojiConfig.emoji.includes(query)) {
        return true
      }
      
      // Search by category
      if (emojiConfig.category.toLowerCase().includes(query)) {
        return true
      }
      
      // Search by emoji name/keywords
      const names = emojiNames[emojiConfig.emoji] || []
      if (names.some(name => name.includes(query))) {
        return true
      }
      
      return false
    })
  }

  // ==================== PROPERTY MENU ====================

  const totalWeight = calculateTotalWeight()
  const topVoters = getTopVoters()
  const uniqueUserCount = getUniqueUserCount()
  const voteCount = uniqueUserCount // Count unique users, not individual emoji votes
  const remainingVoters = voteCount > 2 ? voteCount - 2 : 0
  const voterTooltip = voteCount > 1 ? getAllVoterNames() : (topVoters[0]?.userName || '')
  const votedEmojis = getVotedEmojis()
  const filteredEmojis = getFilteredEmojis()

    usePropertyMenu([], () => {})

  // Get current user ID safely (for render-time use)
  function getCurrentUserId(): string {
    try {
      if (typeof figma !== 'undefined' && figma.currentUser) {
        return figma.currentUser.id || 'anonymous'
      }
    } catch (e) {
      // If we can't access currentUser during render, fall back to synced state
    }
    return currentUserId || 'anonymous'
  }

  // ==================== UI COMPONENTS ====================

  function EmojiButton({ emoji, onClick }: { emoji: string; onClick: () => void }) {
    const emojiVotes = votes.filter((v: { emoji: string }) => v.emoji === emoji)
    const count = emojiVotes.length
    const activeUserId = getCurrentUserId()
    const userHasVoted = !!activeUserId && emojiVotes.some((v: { userId: string }) => v.userId === activeUserId)
    const containerFill = userHasVoted ? colors.primary.lighter : colors.neutral.gray100
    const containerStroke = userHasVoted ? colors.primary.main : colors.neutral.gray300
    const badgeFill = userHasVoted ? colors.primary.main : colors.neutral.gray300
    const badgeText = userHasVoted ? colors.neutral.white : colors.neutral.gray700

    return (
      <AutoLayout
        direction="horizontal"
        spacing={SPACING.sm}
        padding={{ vertical: SPACING.sm, horizontal: SPACING.md }}
        cornerRadius={RADIUS.md}
        fill={containerFill}
        stroke={containerStroke}
        strokeWidth={1}
        onClick={onClick}
        verticalAlignItems="center"
        horizontalAlignItems="center"
        height={42}
        hoverStyle={{ fill: colors.primary.lighter, stroke: colors.primary.light }}
      >
        <Text fontFamily={TYPOGRAPHY.family} fontSize={24}>{emoji}</Text>
        {count > 0 && (
          <AutoLayout
            padding={{ vertical: 2, horizontal: SPACING.sm }}
            cornerRadius={RADIUS.full}
            fill={badgeFill}
            horizontalAlignItems="center"
            verticalAlignItems="center"
          >
            <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={badgeText} fontWeight={TYPOGRAPHY.weight.semibold}>
              {count}
            </Text>
          </AutoLayout>
        )}
      </AutoLayout>
    )
  }

  function UserAvatar({ vote, index }: { vote: Vote; index: number }) {
    const initials = getInitials(vote.userName)
    const avatarColor = getUserColor(vote.userId, vote.userColor)
    
    return (
      <AutoLayout
        width={36}
        height={36}
        cornerRadius={18}
        fill={avatarColor}
        horizontalAlignItems="center"
        verticalAlignItems="center"
        effect={SHADOWS.sm}
      >
        <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={colors.neutral.white} fontWeight={TYPOGRAPHY.weight.bold}>
          {initials}
        </Text>
      </AutoLayout>
    )
  }

  function PreferenceBar({ 
    progressPercent
  }: { 
    progressPercent: number
  }) {
    // Color is based on progress percent (0-100)
    const barColor = getGradientColor(progressPercent) // hex string
    
    // Widget width is 360px, padding is 20px each side = 320px available.
    // Use 320px to avoid overflow and stay responsive.
    const barWidth = Math.round((320 * progressPercent) / 100)
    
    return (
      <AutoLayout direction="vertical" spacing={SPACING.sm} width="fill-parent">
        <AutoLayout
          width="fill-parent"
          height={12}
          cornerRadius={RADIUS.lg}
          fill={colors.neutral.gray200}
          overflow="hidden"
          direction="horizontal"
        >
          {progressPercent > 0 && (
            <AutoLayout
              width={barWidth}
              height="fill-parent"
              fill={barColor}
            />
          )}
        </AutoLayout>
      </AutoLayout>
    )
  }

  // ==================== MAIN RENDER ====================

  const positiveWeight = calculatePositiveWeight(votes)
  const negativeWeightAbs = calculateNegativeWeightAbs(votes)
  const totalMagnitude = positiveWeight + negativeWeightAbs
  const progressPercent = totalMagnitude > 0 
    ? Math.max(0, Math.min(100, (positiveWeight / totalMagnitude) * 100))
    : 0

  return (
    <AutoLayout
      direction="vertical"
      spacing={SPACING.xl}
      padding={{ vertical: 24, horizontal: 20 }}
      cornerRadius={RADIUS.xl}
      fill={colors.neutral.gray50}
      stroke={colors.neutral.gray300}
      strokeWidth={1}
      width={360}
      effect={SHADOWS.md}
    >
      {/* Header */}
      <AutoLayout 
        direction="horizontal" 
        spacing={SPACING.md} 
        verticalAlignItems="center" 
        width="fill-parent"
      >
        <AutoLayout
          width="fill-parent"
          direction="vertical"
          spacing={SPACING.xs}
          onClick={() => {
            // Extract number from current variant name (e.g., "Variant 1" -> 1)
            const match = variantName.match(/Variant (\d+)/)
            const currentNumber = match ? parseInt(match[1], 10) : 1
            const nextNumber = currentNumber >= 20 ? 1 : currentNumber + 1
            setVariantName(`Variant ${nextNumber}`)
          }}
          hoverStyle={{ opacity: 0.8 }}
        >
          <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.heading.lg} fontWeight={TYPOGRAPHY.weight.bold} fill={colors.neutral.gray900}>
            {variantName}
          </Text>
          <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={colors.neutral.gray500} fontWeight={TYPOGRAPHY.weight.regular} width="fill-parent">
            React to share how you feel about this option
          </Text>
        </AutoLayout>

        {/* User Avatars - Top Right */}
        {topVoters.length > 0 && (
          <AutoLayout
            direction="vertical"
            spacing={0}
            width="hug-contents"
            verticalAlignItems="center"
            horizontalAlignItems="center"
          >
            <AutoLayout
              direction="horizontal"
              spacing={-8}
              verticalAlignItems="center"
              width="hug-contents"
              tooltip={voterTooltip}
            >
              {topVoters.map((vote, index) => (
                <AutoLayout key={`${vote.userId}-${vote.timestamp}`} width="hug-contents" height="hug-contents">
                  <UserAvatar vote={vote} index={index} />
                </AutoLayout>
              ))}
              {remainingVoters > 0 && (
                <AutoLayout
                  width={36}
                  height={36}
                  cornerRadius={18}
                  fill={colors.neutral.gray200}
                  stroke={colors.neutral.gray300}
                  strokeWidth={2}
                  verticalAlignItems="center"
                  horizontalAlignItems="center"
                >
                  <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.xs} fill={colors.neutral.gray600} fontWeight={TYPOGRAPHY.weight.semibold}>
                    +{remainingVoters}
                  </Text>
                </AutoLayout>
              )}
            </AutoLayout>
          </AutoLayout>
        )}
      </AutoLayout>
      {/* Vote Stats */}
      {voteCount > 0 && (
        <AutoLayout direction="vertical" spacing={SPACING.sm} width="fill-parent">
          <AutoLayout direction="horizontal" spacing={SPACING.sm} verticalAlignItems="center" width="fill-parent">
            <AutoLayout direction="horizontal" spacing={SPACING.xs} verticalAlignItems="center" width="hug-contents">
              <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={colors.neutral.gray500} fontWeight={TYPOGRAPHY.weight.medium}>
                Votes:
              </Text>
              <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fontWeight={TYPOGRAPHY.weight.semibold} fill={colors.neutral.gray900}>
                {String(voteCount)}
              </Text>
            </AutoLayout>
            <AutoLayout direction="horizontal" spacing={SPACING.xs} verticalAlignItems="center" width="fill-parent" horizontalAlignItems="end">
              <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fontWeight={TYPOGRAPHY.weight.semibold} fill={colors.neutral.gray700}>
                {progressPercent <= 40 ? 'Not a fit' : progressPercent <= 60 ? 'Undecided' : progressPercent < 100 ? 'Strong Option' : 'Team favourite'}
              </Text>
            </AutoLayout>
          </AutoLayout>
          <PreferenceBar progressPercent={progressPercent} />
        </AutoLayout>
      )}


      {/* Emoji Reactions */}
      <AutoLayout direction="vertical" spacing={SPACING.md} width="fill-parent">
        {votedEmojis.length === 0 ? (
          /* Empty State: Full "Add Reaction" CTA */
          <AutoLayout
            direction="horizontal"
            spacing={SPACING.sm}
            stroke={colors.primary.main}
            padding={{ vertical: SPACING.md, horizontal: SPACING.lg }}
            cornerRadius={RADIUS.md}
            fill={colors.primary.lighter}
            strokeWidth={1.5}
            width="fill-parent"
            onClick={() => {
              initializeUserInfo()
              setShowEmojiPicker(!showEmojiPicker)
            }}
            verticalAlignItems="center"
            horizontalAlignItems="center"
            hoverStyle={{ fill: colors.primary.lighter, stroke: colors.primary.light }}
          >
            <Text fontFamily={TYPOGRAPHY.family} fontSize={20} fill={colors.primary.light} fontWeight={TYPOGRAPHY.weight.semibold}>
              +
            </Text>
            <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={colors.primary.light} fontWeight={TYPOGRAPHY.weight.semibold}>
              Add reaction
            </Text>
          </AutoLayout>
        ) : (
            <AutoLayout direction="horizontal" spacing={SPACING.sm} width="fill-parent" wrap>
              {/* Show voted emojis */}
              {votedEmojis.map(emoji => (
                <EmojiButton
                  key={emoji}
                  emoji={emoji}
                  onClick={() => {
                    initializeUserInfo()
                    handleVote(emoji)
                  }}
                />
              ))}
              
              {/* Add Reaction Button (just "+") */}
              <AutoLayout
                width={42}
                height={42}
                cornerRadius={RADIUS.md}
                fill={colors.neutral.gray100}
                stroke={colors.primary.main}
                strokeWidth={1.5}
                horizontalAlignItems="center"
                verticalAlignItems="center"
                onClick={() => {
                initializeUserInfo()
                setShowEmojiPicker(!showEmojiPicker)
                }}
                hoverStyle={{ fill: colors.primary.lighter, stroke: colors.primary.light }}
              >
                <Text fontFamily={TYPOGRAPHY.family} fontSize={18} fill={showEmojiPicker ? colors.primary.light : colors.neutral.gray600} fontWeight={TYPOGRAPHY.weight.semibold}>
                  +
                </Text>
              </AutoLayout>
            </AutoLayout>
        )}

        {/* Emoji Picker Dropdown */}
        {showEmojiPicker && (
          <AutoLayout
            direction="vertical"
            spacing={SPACING.md}
            padding={{ vertical: SPACING.lg, horizontal: 12, top: SPACING.sm }}
            cornerRadius={RADIUS.xl}
            fill={colors.neutral.gray100}
            stroke={colors.neutral.gray300}
            strokeWidth={1}
            width="fill-parent"
            effect={SHADOWS.lg}
          >
            <AutoLayout
              direction="horizontal"
              spacing={SPACING.md}
              padding={{ vertical: SPACING.sm, horizontal: SPACING.md }}
              cornerRadius={RADIUS.lg}
              fill={colors.neutral.gray200}
              stroke={colors.neutral.gray300}
              strokeWidth={1}
              width="fill-parent"
              verticalAlignItems="center"
            >
              <SVG
                src={`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${colors.neutral.gray500}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>`}
                width={24}
                height={24}
              />
              <Input
                value={emojiSearchQuery || ''}
                placeholder="Find the perfect emoji..."
                fill={emojiSearchQuery ? colors.neutral.gray900 : '#EAEAEA'}
                fontSize={TYPOGRAPHY.body.sm}
                fontFamily={TYPOGRAPHY.family}
                width="fill-parent"
                onTextEditEnd={(e: { characters: any }) => {
                  try {
                    const newValue = (e && e.characters) ? e.characters : ''
                    setEmojiSearchQuery(newValue)
                  } catch (error) {
                    // Silently handle errors
                  }
                }}
              />
            </AutoLayout>

            {/* Emoji Grid */}
            {filteredEmojis.length > 0 ? (
              <AutoLayout
                direction="horizontal"
                spacing={20}
                width="fill-parent"
                wrap
                maxHeight={320}
                padding={{ vertical: SPACING.xs, horizontal: 0 }}
              >
                {filteredEmojis.slice(0, 35).map(emojiConfig => (
                  <AutoLayout
                    key={emojiConfig.emoji}
                    width={42}
                    height={42}
                    cornerRadius={RADIUS.md}
                    fill={colors.neutral.gray200}
                    stroke={colors.neutral.gray300}
                    strokeWidth={1}
                    horizontalAlignItems="center"
                    verticalAlignItems="center"
        onClick={() => {
                      handleVote(emojiConfig.emoji)
                      setShowEmojiPicker(false)
                      setEmojiSearchQuery('')
                    }}
                    hoverStyle={{ 
                      fill: colors.primary.lighter, 
                      stroke: colors.primary.light
        }}
                  >
                    <Text fontFamily={TYPOGRAPHY.family} fontSize={24}>{emojiConfig.emoji}</Text>
                  </AutoLayout>
                ))}
              </AutoLayout>
            ) : (
              <AutoLayout
                width="fill-parent"
                padding={{ vertical: SPACING.lg, horizontal: SPACING.lg }}
                horizontalAlignItems="center"
                verticalAlignItems="center"
              >
                <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={colors.neutral.gray500}>
                  No emojis found
      </Text>
              </AutoLayout>
            )}
          </AutoLayout>
        )}
      </AutoLayout>

      {/* Divider */}
      <AutoLayout
        width="fill-parent"
        height={1}
        fill={colors.neutral.gray300}
      />

        {/* Bottom Actions - Reset Votes and Theme Toggle */}
        <AutoLayout
          direction="horizontal"
          spacing={SPACING.sm}
          verticalAlignItems="center"
          width="fill-parent"
        >
          {/* Reset Button - Always visible, disabled when no votes */}
          <AutoLayout
            direction="horizontal"
            spacing={SPACING.sm}
            padding={{ vertical: SPACING.sm, horizontal: SPACING.md }}
            cornerRadius={RADIUS.md}
            fill={voteCount > 0 ? colors.neutral.gray100 : colors.neutral.gray200}
            stroke={voteCount > 0 ? colors.neutral.gray300 : colors.neutral.gray300}
            strokeWidth={1}
            opacity={voteCount > 0 ? 1 : 0.5}
            onClick={voteCount > 0 ? () => {
              try {
                initializeUserInfo()
                const { userId } = getLiveUserContext()
                // Allow any user to reset their own votes
                resetVotes(userId)
              } catch (error) {
                console.error('Reset error:', error)
              }
            } : undefined}
            hoverStyle={voteCount > 0 ? { fill: '#2A1C1C', stroke: colors.error } : undefined}
          >
            <Text fontFamily={TYPOGRAPHY.family} fontSize={TYPOGRAPHY.body.sm} fill={voteCount > 0 ? colors.neutral.gray600 : colors.neutral.gray500} fontWeight={TYPOGRAPHY.weight.medium}>
              ✏️ Reset Votes
            </Text>
          </AutoLayout>

          <AutoLayout width="fill-parent" height={1} />

          {/* Theme Toggle */}
          <AutoLayout
            width={36}
            height={36}
            cornerRadius={18}
            fill={colors.neutral.gray100}
            stroke={colors.neutral.gray300}
            strokeWidth={1}
            horizontalAlignItems="center"
            verticalAlignItems="center"
            onClick={() => {
              setTheme(theme === 'dark' ? 'light' : 'dark')
            }}
            hoverStyle={{ fill: colors.primary.lighter, stroke: colors.primary.main }}
            tooltip={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Text fontFamily={TYPOGRAPHY.family} fontSize={18} fill={colors.neutral.gray700}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </Text>
          </AutoLayout>
        </AutoLayout>
    </AutoLayout>
  )
}

widget.register(Widget)
