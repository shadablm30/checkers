
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Game {

  board: string[][] = [];

  currentPlayer: string = 'red';

  selectedPiece: { row: number; col: number } | null = null;

  gameOver: boolean = false;

  constructor() {
    this.initializeBoard();
  }

  // Initialize 8x8 board
  initializeBoard(): void {

    this.board = Array.from({ length: 8 }, (_, row) =>
      Array.from({ length: 8 }, (_, col) => {

        if (row < 3 && (row + col) % 2 === 1) {
          return 'black';
        }

        if (row > 4 && (row + col) % 2 === 1) {
          return 'red';
        }

        return '';
      })
    );

    this.currentPlayer = 'red';
    this.selectedPiece = null;
    this.gameOver = false;
  }

  // Select a piece
  selectPiece(row: number, col: number): boolean {

    const piece = this.board[row]?.[col];

    if (piece && piece.startsWith(this.currentPlayer)) {

      this.selectedPiece = { row, col };

      return true;
    }

    return false;
  }

  // Switch player
  private switchPlayer(): void {

    this.currentPlayer =
      this.currentPlayer === 'red' ? 'black' : 'red';
  }

  // Count pieces
  private countPieces(color: string): number {

    return this.board.flat().filter(piece =>
      piece.startsWith(color)
    ).length;
  }

  // Check game over
  private checkGameOver(): void {

    const redPieces = this.countPieces('red');
    const blackPieces = this.countPieces('black');

    if (redPieces === 0 || blackPieces === 0) {
      this.gameOver = true;
    }
  }

  // Validate movement
  private isValidMove(targetRow: number, targetCol: number): boolean {

    if (
      targetRow < 0 || targetRow >= 8 ||
      targetCol < 0 || targetCol >= 8
    ) {
      return false;
    }

    if (!this.selectedPiece) {
      return false;
    }

    const { row, col } = this.selectedPiece;

    const piece = this.board[row][col];

    const dx = targetCol - col;
    const dy = targetRow - row;

    // Target cell must be empty
    if (this.board[targetRow][targetCol] !== '') {
      return false;
    }

    const isKing = piece.includes('king');

    const forwardMove =
      (this.currentPlayer === 'red' && dy === -1) ||
      (this.currentPlayer === 'black' && dy === 1);

    // Normal diagonal move
    if (Math.abs(dx) === 1 && Math.abs(dy) === 1) {

      return isKing || forwardMove;
    }

    // Jump and capture
    if (Math.abs(dx) === 2 && Math.abs(dy) === 2) {

      const jumpedRow = (row + targetRow) / 2;
      const jumpedCol = (col + targetCol) / 2;

      const jumpedPiece = this.board[jumpedRow][jumpedCol];

      return (
        jumpedPiece !== '' &&
        !jumpedPiece.startsWith(this.currentPlayer) &&
        (isKing || forwardMove)
      );
    }

    return false;
  }

  // Move piece
  movePiece(targetRow: number, targetCol: number): boolean {

    if (!this.selectedPiece) {
      return false;
    }

    if (!this.isValidMove(targetRow, targetCol)) {
      return false;
    }

    const { row, col } = this.selectedPiece;

    const piece = this.board[row][col];

    // Move piece
    this.board[targetRow][targetCol] = piece;

    this.board[row][col] = '';

    // Capture enemy piece
    if (Math.abs(targetRow - row) === 2) {

      const jumpedRow = (row + targetRow) / 2;
      const jumpedCol = (col + targetCol) / 2;

      this.board[jumpedRow][jumpedCol] = '';
    }

    // King promotion
    if (
      (this.currentPlayer === 'red' && targetRow === 0) ||
      (this.currentPlayer === 'black' && targetRow === 7)
    ) {

      this.board[targetRow][targetCol] =
        `${this.currentPlayer}-king`;
    }

    this.selectedPiece = null;

    this.switchPlayer();

    this.checkGameOver();

    return true;
  }
}
