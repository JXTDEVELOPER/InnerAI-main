// JioSaavn API Service for Music Therapy Integration
// This service provides emotion-based music recommendations using JioSaavn's API

interface JioSaavnTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  image: string;
  url: string;
  preview_url?: string;
  external_urls: {
    jiosaavn: string;
  };
}

interface JioSaavnPlaylist {
  id: string;
  name: string;
  description: string;
  image: string;
  tracks: JioSaavnTrack[];
  external_urls: {
    jiosaavn: string;
  };
}

interface EmotionRecommendations {
  tracks: JioSaavnTrack[];
  playlists: JioSaavnPlaylist[];
}

class JioSaavnService {
  private baseUrl = 'https://www.jiosaavn.com/api.php';
  private isAuthenticated = false;
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  constructor() {
    console.log('🎵 JioSaavn service initialized');
  }

  // Check if JioSaavn is configured
  isConfigured(): boolean {
    return true; // JioSaavn doesn't require API keys for basic functionality
  }

  // Get emotion-based music recommendations
  async getEmotionBasedRecommendations(emotion: string): Promise<EmotionRecommendations> {
    console.log(`🎵 Getting JioSaavn recommendations for emotion: ${emotion}`);
    
    try {
      // Map emotions to JioSaavn search terms and genres
      const emotionMappings = this.getEmotionMappings(emotion);
      
      // Get tracks based on emotion
      const tracks = await this.searchTracks(emotionMappings.searchTerms, emotionMappings.genres);
      
      // Get playlists based on emotion
      const playlists = await this.searchPlaylists(emotionMappings.playlistTerms);
      
      return {
        tracks: tracks.slice(0, 20), // Limit to 20 tracks
        playlists: playlists.slice(0, 10) // Limit to 10 playlists
      };
    } catch (error) {
      console.error('❌ Failed to get JioSaavn recommendations:', error);
      throw new Error('Unable to fetch music recommendations from JioSaavn');
    }
  }

  // Search for tracks
  async searchTracks(query: string, genres: string[] = []): Promise<JioSaavnTrack[]> {
    try {
      // For now, return mock data since JioSaavn doesn't have a public API
      // In a real implementation, you would use their internal API or web scraping
      return this.getMockTracks(query, genres);
    } catch (error) {
      console.error('❌ Failed to search tracks:', error);
      return [];
    }
  }

  // Search for playlists
  async searchPlaylists(query: string): Promise<JioSaavnPlaylist[]> {
    try {
      // For now, return mock data
      return this.getMockPlaylists(query);
    } catch (error) {
      console.error('❌ Failed to search playlists:', error);
      return [];
    }
  }

  // Get emotion mappings for search terms
  private getEmotionMappings(emotion: string) {
    const mappings: { [key: string]: { searchTerms: string; genres: string[]; playlistTerms: string } } = {
      'happy': {
        searchTerms: 'happy upbeat joyful',
        genres: ['pop', 'dance', 'bollywood'],
        playlistTerms: 'happy mood celebration'
      },
      'sad': {
        searchTerms: 'sad emotional melancholy',
        genres: ['indie', 'acoustic', 'classical'],
        playlistTerms: 'sad songs emotional'
      },
      'anxious': {
        searchTerms: 'calm peaceful meditation',
        genres: ['ambient', 'instrumental', 'meditation'],
        playlistTerms: 'calm anxiety relief'
      },
      'angry': {
        searchTerms: 'energetic rock metal',
        genres: ['rock', 'metal', 'alternative'],
        playlistTerms: 'angry energetic'
      },
      'excited': {
        searchTerms: 'energetic upbeat party',
        genres: ['pop', 'dance', 'electronic'],
        playlistTerms: 'excited party energy'
      },
      'calm': {
        searchTerms: 'peaceful calm ambient',
        genres: ['ambient', 'classical', 'instrumental'],
        playlistTerms: 'calm peaceful meditation'
      },
      'motivated': {
        searchTerms: 'motivational inspiring pump up',
        genres: ['pop', 'rock', 'hip-hop'],
        playlistTerms: 'motivational inspiring'
      },
      'stressed': {
        searchTerms: 'relaxing stress relief',
        genres: ['ambient', 'classical', 'nature'],
        playlistTerms: 'stress relief relaxing'
      }
    };

    return mappings[emotion.toLowerCase()] || mappings['calm'];
  }

  // Mock tracks data (replace with actual API calls)
  private getMockTracks(query: string, genres: string[]): JioSaavnTrack[] {
    const mockTracks: JioSaavnTrack[] = [
      {
        id: '1',
        title: 'Peaceful Morning',
        artist: 'Nature Sounds',
        album: 'Calm Collection',
        duration: 180,
        image: '/images/album-placeholder.jpg',
        url: 'https://www.jiosaavn.com/song/peaceful-morning/1',
        preview_url: '/audio/peaceful-morning.mp3',
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/song/peaceful-morning/1'
        }
      },
      {
        id: '2',
        title: 'Happy Vibes',
        artist: 'Bollywood Hits',
        album: 'Mood Boosters',
        duration: 240,
        image: '/images/album-placeholder.jpg',
        url: 'https://www.jiosaavn.com/song/happy-vibes/2',
        preview_url: '/audio/happy-vibes.mp3',
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/song/happy-vibes/2'
        }
      },
      {
        id: '3',
        title: 'Meditation Flow',
        artist: 'Zen Master',
        album: 'Mindfulness',
        duration: 300,
        image: '/images/album-placeholder.jpg',
        url: 'https://www.jiosaavn.com/song/meditation-flow/3',
        preview_url: '/audio/meditation-flow.mp3',
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/song/meditation-flow/3'
        }
      },
      {
        id: '4',
        title: 'Energy Boost',
        artist: 'Workout Music',
        album: 'Motivation',
        duration: 200,
        image: '/images/album-placeholder.jpg',
        url: 'https://www.jiosaavn.com/song/energy-boost/4',
        preview_url: '/audio/energy-boost.mp3',
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/song/energy-boost/4'
        }
      },
      {
        id: '5',
        title: 'Emotional Healing',
        artist: 'Therapy Sounds',
        album: 'Recovery',
        duration: 280,
        image: '/images/album-placeholder.jpg',
        url: 'https://www.jiosaavn.com/song/emotional-healing/5',
        preview_url: '/audio/emotional-healing.mp3',
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/song/emotional-healing/5'
        }
      }
    ];

    return mockTracks;
  }

  // Mock playlists data
  private getMockPlaylists(query: string): JioSaavnPlaylist[] {
    const mockPlaylists: JioSaavnPlaylist[] = [
      {
        id: '1',
        name: 'Mental Wellness Collection',
        description: 'Curated songs for emotional support and mental health',
        image: '/images/playlist-placeholder.jpg',
        tracks: [],
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/playlist/mental-wellness/1'
        }
      },
      {
        id: '2',
        name: 'Calm & Peaceful',
        description: 'Relaxing music for stress relief and meditation',
        image: '/images/playlist-placeholder.jpg',
        tracks: [],
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/playlist/calm-peaceful/2'
        }
      },
      {
        id: '3',
        name: 'Mood Boosters',
        description: 'Upbeat songs to lift your spirits',
        image: '/images/playlist-placeholder.jpg',
        tracks: [],
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/playlist/mood-boosters/3'
        }
      },
      {
        id: '4',
        name: 'Therapy Sessions',
        description: 'Professional therapeutic music for mental health',
        image: '/images/playlist-placeholder.jpg',
        tracks: [],
        external_urls: {
          jiosaavn: 'https://www.jiosaavn.com/playlist/therapy-sessions/4'
        }
      }
    ];

    return mockPlaylists;
  }

  // Convert JioSaavn track to internal format
  convertToTrack(track: JioSaavnTrack, emotion: string) {
    return {
      id: track.id,
      title: track.title,
      artist: track.artist,
      album: track.album,
      duration: track.duration,
      image: track.image,
      url: track.url,
      preview_url: track.preview_url,
      external_urls: track.external_urls,
      emotion: emotion
    };
  }

  // Search for specific tracks
  async searchTracksByQuery(query: string): Promise<JioSaavnTrack[]> {
    console.log(`🔍 Searching JioSaavn for: ${query}`);
    
    try {
      // In a real implementation, this would make API calls to JioSaavn
      // For now, return filtered mock data
      const allTracks = this.getMockTracks(query, []);
      return allTracks.filter(track => 
        track.title.toLowerCase().includes(query.toLowerCase()) ||
        track.artist.toLowerCase().includes(query.toLowerCase()) ||
        track.album.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('❌ Search failed:', error);
      return [];
    }
  }
}

// Export singleton instance
const jiosaavnService = new JioSaavnService();
export default jiosaavnService;
