import { describe, it, expect } from 'vitest';

describe('Tracker Dashboard', () => {
    it('should load Supabase config', async () => {
        const { isConfigured } = await import('../src/lib/supabase');
        expect(typeof isConfigured).toBe('boolean');
    });

    it('should export tracker components', async () => {
        const YouTubeTracker = await import('../src/pages/YouTubeTracker');
        const NewsTracker = await import('../src/pages/NewsTracker');
        const LinkedInTracker = await import('../src/pages/LinkedInTracker');

        expect(YouTubeTracker.default).toBeDefined();
        expect(NewsTracker.default).toBeDefined();
        expect(LinkedInTracker.default).toBeDefined();
    });

    it('should export layout component', async () => {
        const Layout = await import('../src/components/Layout');
        expect(Layout.default).toBeDefined();
    });

    it('should export chatbot component', async () => {
        const Chatbot = await import('../src/components/Chatbot');
        expect(Chatbot.default).toBeDefined();
    });

    it('should have valid App component', async () => {
        const App = await import('../src/App');
        expect(App.default).toBeDefined();
    });
});

describe('Supabase Integration', () => {
    it('should create supabase client', async () => {
        const { supabase } = await import('../src/lib/supabase');
        expect(supabase).toBeDefined();
        expect(supabase.from).toBeDefined();
    });

    it('should detect configuration status', async () => {
        const { isConfigured } = await import('../src/lib/supabase');
        expect(typeof isConfigured).toBe('boolean');
    });
});
