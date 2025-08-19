#!/bin/bash

echo "🚀 Performance Testing Script for Laravel Inertia vs React SPA"
echo "=============================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Function to wait for server to be ready
wait_for_server() {
    local url=$1
    local max_attempts=30
    local attempt=1
    
    echo -e "${YELLOW}Waiting for server at $url to be ready...${NC}"
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s "$url" > /dev/null 2>&1; then
            echo -e "${GREEN}Server is ready!${NC}"
            return 0
        fi
        echo -n "."
        sleep 1
        attempt=$((attempt + 1))
    done
    
    echo -e "${RED}Server failed to start within $max_attempts seconds${NC}"
    return 1
}

# Build both applications
echo -e "${BLUE}📦 Building applications...${NC}"

echo "Building React SPA..."
cd react-spa
npm run build
cd ..

echo "Building Laravel app..."
npm run build

echo -e "${GREEN}✅ Both applications built successfully!${NC}"

# Check if servers are already running
if check_port 4173; then
    echo -e "${YELLOW}⚠️  Port 4173 (React SPA) is already in use${NC}"
    REACT_RUNNING=true
else
    REACT_RUNNING=false
fi

if check_port 8000; then
    echo -e "${YELLOW}⚠️  Port 8000 (Laravel) is already in use${NC}"
    LARAVEL_RUNNING=true
else
    LARAVEL_RUNNING=false
fi

# Start React SPA if not running
if [ "$REACT_RUNNING" = false ]; then
    echo -e "${BLUE}🌐 Starting React SPA on port 4173...${NC}"
    cd react-spa
    npm run preview &
    REACT_PID=$!
    cd ..
    
    wait_for_server "http://localhost:4173"
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to start React SPA${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}React SPA already running on port 4173${NC}"
fi

# Start Laravel if not running
if [ "$LARAVEL_RUNNING" = false ]; then
    echo -e "${BLUE}🌐 Starting Laravel app on port 8000...${NC}"
    
    # Set up Laravel environment if needed
    if [ ! -f .env ]; then
        echo "Setting up Laravel environment..."
        cp .env.example .env
        php artisan key:generate
        php artisan config:cache
        php artisan route:cache
        php artisan view:cache
    fi
    
    php artisan serve --host=0.0.0.0 --port=8000 &
    LARAVEL_PID=$!
    
    wait_for_server "http://localhost:8000"
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to start Laravel app${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}Laravel app already running on port 8000${NC}"
fi

echo ""
echo -e "${GREEN}🎉 Both applications are running!${NC}"
echo ""
echo -e "${BLUE}📊 Performance Testing URLs:${NC}"
echo -e "React SPA: ${GREEN}http://localhost:4173${NC}"
echo -e "Laravel Inertia: ${GREEN}http://localhost:8000${NC}"
echo ""
echo -e "${BLUE}🔧 Performance Testing Tools:${NC}"
echo "1. Chrome DevTools → Performance tab"
echo "2. Lighthouse: chrome://lighthouse/"
echo "3. WebPageTest: https://www.webpagetest.org/"
echo "4. GTmetrix: https://gtmetrix.com/"
echo ""
echo -e "${YELLOW}💡 Tips for testing:${NC}"
echo "- Test on incognito/private browsing mode"
echo "- Disable browser extensions"
echo "- Test on different network conditions (DevTools → Network → Throttling)"
echo "- Compare Core Web Vitals (FCP, LCP, TTI, CLS)"
echo ""
echo -e "${BLUE}📈 Key metrics to compare:${NC}"
echo "• First Contentful Paint (FCP)"
echo "• Largest Contentful Paint (LCP)"
echo "• Time to Interactive (TTI)"
echo "• Total Blocking Time (TBT)"
echo "• Cumulative Layout Shift (CLS)"
echo "• Bundle size and loading times"
echo "• Navigation performance"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Shutting down servers...${NC}"
    
    if [ "$REACT_RUNNING" = false ] && [ ! -z "$REACT_PID" ]; then
        kill $REACT_PID 2>/dev/null
        echo "React SPA server stopped"
    fi
    
    if [ "$LARAVEL_RUNNING" = false ] && [ ! -z "$LARAVEL_PID" ]; then
        kill $LARAVEL_PID 2>/dev/null
        echo "Laravel server stopped"
    fi
    
    echo -e "${GREEN}✅ Cleanup complete${NC}"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

echo -e "${YELLOW}Press Ctrl+C to stop both servers and exit${NC}"
echo ""

# Keep script running
while true; do
    sleep 1
done
