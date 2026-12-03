import { useEffect, useRef } from "react";
import headSrc from "../assets/pong-head.webp";

type Props = {
  width?: number;
  height?: number;
  /** Called when the player presses Escape. */
  onClose?: () => void;
};

export default function PongGameFace({ width = 800, height = 500, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Kept in a ref so a new onClose from a re-render does not restart the game.
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let gameState: 'playing' | 'result' = 'playing';
    const twoPlayerMode = false;

    // Everything the game starts is stopped again in the cleanup below.
    let frameId = 0;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
        const id = window.setTimeout(() => { timers.delete(id); fn(); }, ms);
        timers.add(id);
    };

    // Game Constants
    const PADDLE_WIDTH = 10;
    const PADDLE_HEIGHT = 100;
    const PADDLE_SPEED = 500;
    const BUFFER = 15;
    const MAX_BALL_SPEED = 1500;
    const WINNING_SCORE = 5;
    const AI_UPDATE_INTERVAL = 1000;
    const INITIAL_BALLSPEED_X = 600;
    const INITIAL_BALLSPEED_Y = 20;
    const PONG_UP_1 = 'ArrowUp';
    const PONG_DOWN_1 = 'ArrowDown';
    const PONG_UP_2 = 'o';
    const PONG_DOWN_2 = 'k';

    // The ball is the cut-out head: BALL_H tall, as wide as the image's proportions allow.
    // Collisions use its bounding box.
    const BALL_H = 90;
    let ballW = BALL_H * 0.7; // replaced by the image's real proportions once it loads

    // Spin (radians per second; positive is clockwise on screen) turns the head as it flies.
    // A moving paddle brushes the ball and sets its spin; a wall bounce pulls the spin towards
    // rolling along that wall; and spin fades slowly in the air. It changes only how the ball
    // looks, not where it goes.
    const SPIN_FROM_PADDLE = 0.02;  // spin per px/s of paddle speed at contact
    const SPIN_KEPT_ON_HIT = 0.3;   // share of the old spin that survives a paddle hit
    const WALL_GRIP = 0.25;         // how far a wall bounce moves spin towards rolling
    const SPIN_DECAY = 0.4;         // per second
    const MAX_SPIN = 4 * Math.PI;   // two turns a second
    let spin = 0;
    let angle = 0;
    let paddle1Vel = 0, paddle2Vel = 0; // px/s, measured each frame

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    let lastTime = performance.now();
    let aiLastUpdateTime = 0;
    let aiTargetY = (canvasHeight - PADDLE_HEIGHT) / 2; // AI's current target
    let player1Y = (canvasHeight - PADDLE_HEIGHT) / 2;
    let player2Y = (canvasHeight - PADDLE_HEIGHT) / 2;
    let ballX = canvasWidth / 2, ballY = canvasHeight / 2;
    let ballSpeedX = 0, ballSpeedY = 0;
    const player1 = "Good job! I'm impressed!";
    const player2 = "Better luck next time!";
    let winner = player1;
    let player1Score = 0;
    let player2Score = 0;

    const ballImg = new Image();
    ballImg.src = headSrc;
    ballImg.onload = () => {
        ballW = BALL_H * (ballImg.naturalWidth / ballImg.naturalHeight);
        ballReset();
        lastTime = performance.now();
        frameId = requestAnimationFrame(gameLoop);
    };
    ballImg.onerror = () => {
        console.error("Failed to load ball image");
    };

    // To track which keys are currently pressed
    const keysPressed: { [key: string]: boolean } = {};

    function onKeyDown(e: KeyboardEvent) {
        if (e.key === 'Escape') {
            onCloseRef.current?.();
            return;
        }
        // Stop the arrow keys scrolling the page while the game is open
        if ([PONG_UP_1, PONG_DOWN_1].includes(e.key))
            e.preventDefault();
        keysPressed[e.key] = true;
    }

    function onKeyUp(e: KeyboardEvent) {
        keysPressed[e.key] = false;
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    // Predict where the ball will go along the Y-axis when it reaches the target X (AI's paddle)
    function predictBallY(ballX: number, ballY: number, ballVX: number, ballVY: number, targetX: number): number {
        while (ballX < targetX) { // as long as the ball hasn't passed the target X position

            // time until the ball hits the top or bottom wall
            const timeToWallY = ballVY > 0
                ? (canvasHeight - ballY - BALL_H) / ballVY
                : -ballY / ballVY;

            // time until the ball reaches the target X position
            const timeToTargetX = (targetX - ballX) / ballVX;

            if (timeToWallY < timeToTargetX) { // the ball will hit the wall before it reaches the target
                ballX += ballVX * timeToWallY;
                ballY += ballVY * timeToWallY;
                ballVY *= -1; // Ball bounces when it hits the wall
            }
            else { // the ball will reach the target X before hitting any wall
                ballX += ballVX * timeToTargetX;
                ballY += ballVY * timeToTargetX;
                break;
            }
        }
        return ballY + BALL_H / 2; // centre of the ball
    }

    function updatePlayerPositions(deltaTime: number) {
        const before1 = player1Y, before2 = player2Y;
        movePaddles(deltaTime);
        if (deltaTime > 0) {
            paddle1Vel = (player1Y - before1) / deltaTime;
            paddle2Vel = (player2Y - before2) / deltaTime;
        }
    }

    function movePaddles(deltaTime: number) {
        // Player 1 movement
        if (keysPressed[PONG_UP_1])
            player1Y -= PADDLE_SPEED * deltaTime;
        if (keysPressed[PONG_DOWN_1])
            player1Y += PADDLE_SPEED * deltaTime;

        if (twoPlayerMode) {
            // Player 2 movement
            if (keysPressed[PONG_UP_2])
                player2Y -= PADDLE_SPEED * deltaTime;
            if (keysPressed[PONG_DOWN_2])
                player2Y += PADDLE_SPEED * deltaTime;
        }
        else if (ballSpeedX > 0) { // the AI only moves while the ball is coming towards it
            const now = performance.now();

            if (now - aiLastUpdateTime >= AI_UPDATE_INTERVAL) {
                aiTargetY = predictBallY(
                    ballX, ballY,
                    ballSpeedX, ballSpeedY,
                    canvasWidth - PADDLE_WIDTH - BUFFER - ballW
                );
                aiLastUpdateTime = now;
            }
            // Move paddle smoothly toward predicted Y
            const paddleCenter = player2Y + PADDLE_HEIGHT / 2;

            if (paddleCenter < aiTargetY - PADDLE_SPEED * deltaTime)
                player2Y += PADDLE_SPEED * deltaTime;
            else if (paddleCenter > aiTargetY + PADDLE_SPEED * deltaTime)
                player2Y -= PADDLE_SPEED * deltaTime;
        }
        player1Y = Math.max(0, Math.min(canvasHeight - PADDLE_HEIGHT, player1Y));
        player2Y = Math.max(0, Math.min(canvasHeight - PADDLE_HEIGHT, player2Y));
    }

    // Game Loop
    function gameLoop(currentTime: number) {
        const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.05); // seconds; capped so a hidden tab can't make the ball jump
        lastTime = currentTime;

        if (gameState === 'result') {
            drawResult();
        }
        else {
            update(deltaTime);
            draw();
        }
        frameId = requestAnimationFrame(gameLoop);
    }

    function ballMove(deltaTime: number) {
        ballX += ballSpeedX * deltaTime;
        ballY += ballSpeedY * deltaTime;
        spin *= Math.exp(-SPIN_DECAY * deltaTime);
        angle = (angle + spin * deltaTime) % (2 * Math.PI);
    }

    const clampSpin = (v: number) => Math.max(-MAX_SPIN, Math.min(MAX_SPIN, v));

    // Rolling along the top wall to the right turns the ball anticlockwise; along the bottom, clockwise.
    function wallSpin(wall: 'top' | 'bottom') {
        const rolling = (wall === 'top' ? -1 : 1) * ballSpeedX / (BALL_H / 2);
        spin = clampSpin(spin + (rolling - spin) * WALL_GRIP);
    }

    function bounceOffPaddle(paddleY: number, paddleVel: number, direction: 1 | -1) {
        // The paddle drags the side of the ball it touches: the left paddle moving down turns the
        // ball anticlockwise, the right paddle moving down turns it clockwise.
        spin = clampSpin(spin * SPIN_KEPT_ON_HIT - direction * paddleVel * SPIN_FROM_PADDLE);

        const hitPos = (ballY + BALL_H / 2) - (paddleY + PADDLE_HEIGHT / 2); // difference between the centres of the ball and the paddle
        const normalized = hitPos / (PADDLE_HEIGHT / 2); // -1 (top) to 1 (bottom)

        const bounceAngle = normalized * Math.PI / 4; // -45 to +45 degrees
        const speed = Math.sqrt(ballSpeedX ** 2 + ballSpeedY ** 2);

        const newSpeed = Math.min(speed * 1.025, MAX_BALL_SPEED);
        ballSpeedX = direction * Math.abs(Math.cos(bounceAngle) * newSpeed);
        ballSpeedY = Math.sin(bounceAngle) * speed;
    }

    function checkCollisions() {
        // Ball collision with top and bottom
        if (ballY <= 0) {
            ballY = 0; // Push ball back inside. Fixes wall "hugging"
            ballSpeedY = Math.abs(ballSpeedY);
            wallSpin('top');
        }
        else if (ballY + BALL_H >= canvasHeight) {
            ballY = canvasHeight - BALL_H;
            ballSpeedY = -Math.abs(ballSpeedY);
            wallSpin('bottom');
        }

        // Player 1 paddle collision (left): bounce to the right
        if (ballSpeedX < 0 && ballX <= PADDLE_WIDTH + BUFFER && ballY + BALL_H >= player1Y && ballY <= player1Y + PADDLE_HEIGHT)
            bounceOffPaddle(player1Y, paddle1Vel, 1);

        // Player 2 paddle collision (right): bounce to the left
        if (ballSpeedX > 0 && ballX + ballW >= canvasWidth - PADDLE_WIDTH - BUFFER && ballY + BALL_H >= player2Y && ballY <= player2Y + PADDLE_HEIGHT)
            bounceOffPaddle(player2Y, paddle2Vel, -1);
    }

    function ballReset() {
        // Centre the ball and pause it for a second
        ballX = (canvasWidth - ballW) / 2;
        ballY = (canvasHeight - BALL_H) / 2;
        ballSpeedX = 0;
        ballSpeedY = 0;
        spin = 0;
        angle = 0;

        later(() => {
            ballSpeedX = twoPlayerMode
                ? INITIAL_BALLSPEED_X * (Math.random() > 0.5 ? 1 : -1)
                : -INITIAL_BALLSPEED_X; // serve towards the player
            ballSpeedY = INITIAL_BALLSPEED_Y * (Math.random() > 0.5 ? 1 : -1);
        }, 1000);
    }

    function update(deltaTime: number) {
        updatePlayerPositions(deltaTime);
        ballMove(deltaTime);
        checkCollisions();

        // Reset ball if missed and count score
        if (ballX + ballW < 0) {
            player2Score++;
            if (player2Score === WINNING_SCORE) {
                gameState = 'result';
                winner = player2;
            }
            ballReset();
        }
        else if (ballX > canvasWidth) {
            player1Score++;
            if (player1Score === WINNING_SCORE) {
                gameState = 'result';
                winner = player1;
            }
            ballReset();
        }
    }

    function drawBackground() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = 'black';
    }

    // Text that stays readable over the blurred hero behind the game: bold, dark blue,
    // with a thick white outline.
    function drawLabel(text: string, centreX: number, baselineY: number, size: number) {
        ctx.save();
        ctx.font = `800 ${size}px Inter, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(4, size / 8);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeText(text, centreX, baselineY);
        ctx.fillStyle = '#0c4a6e'; // sky-900
        ctx.fillText(text, centreX, baselineY);
        ctx.restore();
    }

    function drawResult() {
        drawBackground();
        drawLabel(winner, canvasWidth / 2, canvasHeight / 4, 40);
    }

    function draw() {
        drawBackground();

        // Paddles
        ctx.fillRect(BUFFER, player1Y, PADDLE_WIDTH, PADDLE_HEIGHT);
        ctx.fillRect(canvasWidth - PADDLE_WIDTH - BUFFER, player2Y, PADDLE_WIDTH, PADDLE_HEIGHT);

        // Centre line
        for (let i = 0; i < canvasHeight; i += canvasHeight / 20)
            ctx.fillRect(canvasWidth / 2, i, 3, canvasHeight / 40);

        // Ball: the head image, whose transparent background gives it the head's shape,
        // turned about its centre by the spin so far
        ctx.save();
        ctx.translate(ballX + ballW / 2, ballY + BALL_H / 2);
        ctx.rotate(angle);
        ctx.drawImage(ballImg, -ballW / 2, -BALL_H / 2, ballW, BALL_H);
        ctx.restore();

        // Scores
        drawLabel(player1Score.toString(), canvasWidth * 0.4, 96, 80);
        drawLabel(player2Score.toString(), canvasWidth * 0.6, 96, 80);
    }

    return () => {
        ballImg.onload = null;
        cancelAnimationFrame(frameId);
        timers.forEach(clearTimeout);
        document.removeEventListener('keydown', onKeyDown);
        document.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  return (
    <div className="w-full h-full backdrop-blur-sm bg-white/10 rounded-2xl">
        <canvas
            ref={canvasRef}
            width={width}
            height={height}
            className="rounded-2xl bg-transparent w-full h-full"
        />
    </div>
  );
}
