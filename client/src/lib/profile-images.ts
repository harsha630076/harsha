// AI-Style Profile Image Generator for Leaderboard
export class ProfileImageGenerator {
  private static colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
  ];

  private static patterns = [
    'geometric', 'abstract', 'minimal', 'gradient', 'artistic'
  ];

  // Generate consistent profile image based on user ID
  static generateProfileImage(userId: number, userName: string): string {
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 120;
    const ctx = canvas.getContext('2d');

    if (!ctx) return this.getFallbackAvatar(userName);

    // Use user ID for consistent colors and patterns
    const colorIndex = userId % this.colors.length;
    const patternIndex = userId % this.patterns.length;
    
    const primaryColor = this.colors[colorIndex];
    const secondaryColor = this.colors[(colorIndex + 3) % this.colors.length];

    // Create gradient background
    const gradient = ctx.createRadialGradient(60, 60, 0, 60, 60, 60);
    gradient.addColorStop(0, primaryColor);
    gradient.addColorStop(1, secondaryColor);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 120, 120);

    // Add pattern based on user ID
    this.addPattern(ctx, patternIndex, userId);

    // Add initials
    const initials = this.getInitials(userName);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, 60, 60);

    return canvas.toDataURL('image/png');
  }

  private static addPattern(ctx: CanvasRenderingContext2D, patternIndex: number, userId: number) {
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;

    switch (patternIndex) {
      case 0: // Geometric circles
        for (let i = 0; i < 3; i++) {
          const radius = 15 + (i * 10);
          ctx.beginPath();
          ctx.arc(60, 60, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        break;
      
      case 1: // Abstract lines
        for (let i = 0; i < 5; i++) {
          const angle = (userId + i) * 0.5;
          ctx.beginPath();
          ctx.moveTo(60 + Math.cos(angle) * 20, 60 + Math.sin(angle) * 20);
          ctx.lineTo(60 + Math.cos(angle + 0.5) * 40, 60 + Math.sin(angle + 0.5) * 40);
          ctx.stroke();
        }
        break;
      
      case 2: // Minimal squares
        const size = 15;
        ctx.strokeRect(60 - size, 60 - size, size * 2, size * 2);
        ctx.strokeRect(60 - size/2, 60 - size/2, size, size);
        break;
      
      case 3: // Gradient overlay (already applied)
        break;
      
      case 4: // Artistic curves
        ctx.beginPath();
        ctx.arc(40, 40, 20, 0, Math.PI);
        ctx.arc(80, 80, 20, Math.PI, Math.PI * 2);
        ctx.stroke();
        break;
    }
    
    ctx.globalAlpha = 1;
  }

  private static getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  private static getFallbackAvatar(userName: string): string {
    // SVG fallback for environments where canvas is not available
    const initials = this.getInitials(userName);
    const colorIndex = userName.length % this.colors.length;
    const bgColor = this.colors[colorIndex];
    
    const svg = `
      <svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${this.colors[(colorIndex + 3) % this.colors.length]};stop-opacity:1" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="60" fill="url(#grad)" />
        <text x="60" y="60" font-family="Arial" font-size="32" font-weight="bold" 
              text-anchor="middle" dominant-baseline="central" fill="white">
          ${initials}
        </text>
      </svg>
    `;
    
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }

  // Generate reward item images
  static generateRewardImage(rewardTitle: string, category: string): string {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 150;
    const ctx = canvas.getContext('2d');

    if (!ctx) return this.getFallbackRewardImage(rewardTitle, category);

    // Category-based colors and icons
    const categoryConfig = this.getRewardCategoryConfig(category);
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, 200, 150);
    gradient.addColorStop(0, categoryConfig.primaryColor);
    gradient.addColorStop(1, categoryConfig.secondaryColor);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 200, 150);

    // Add subtle pattern
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 8; j++) {
        if ((i + j) % 2 === 0) {
          ctx.fillRect(i * 20, j * 18, 10, 9);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Add category icon
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(categoryConfig.icon, 100, 60);

    // Add title
    ctx.font = 'bold 14px Arial';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    const words = rewardTitle.split(' ');
    const maxWidth = 180;
    let y = 110;
    
    if (words.length <= 2) {
      ctx.fillText(rewardTitle, 100, y);
    } else {
      const line1 = words.slice(0, 2).join(' ');
      const line2 = words.slice(2).join(' ');
      ctx.fillText(line1, 100, y - 8);
      ctx.fillText(line2, 100, y + 8);
    }

    return canvas.toDataURL('image/png');
  }

  private static getRewardCategoryConfig(category: string) {
    const configs = {
      safety: {
        primaryColor: '#FF6B6B',
        secondaryColor: '#FF8E8E',
        icon: '🦺'
      },
      emergency: {
        primaryColor: '#E74C3C',
        secondaryColor: '#F1948A',
        icon: '🚨'
      },
      education: {
        primaryColor: '#3498DB',
        secondaryColor: '#85C1E9',
        icon: '📚'
      },
      tools: {
        primaryColor: '#2ECC71',
        secondaryColor: '#82E5AA',
        icon: '🔧'
      },
      default: {
        primaryColor: '#9B59B6',
        secondaryColor: '#BB8FCE',
        icon: '🎁'
      }
    };

    return configs[category as keyof typeof configs] || configs.default;
  }

  private static getFallbackRewardImage(title: string, category: string): string {
    const config = this.getRewardCategoryConfig(category);
    const svg = `
      <svg width="200" height="150" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rewardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${config.primaryColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${config.secondaryColor};stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="200" height="150" fill="url(#rewardGrad)" />
        <text x="100" y="60" font-family="Arial" font-size="40" text-anchor="middle" fill="white">
          ${config.icon}
        </text>
        <text x="100" y="110" font-family="Arial" font-size="14" font-weight="bold" 
              text-anchor="middle" fill="white">
          ${title.length > 20 ? title.substring(0, 20) + '...' : title}
        </text>
      </svg>
    `;
    
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }
}

// Export singleton instance
export const profileImageGenerator = ProfileImageGenerator;