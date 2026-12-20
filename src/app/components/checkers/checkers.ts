
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Game } from '../../services/game';

@Component({
  selector: 'app-checkers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkers.html',
  styleUrl: './checkers.css',
})
export class Checkers {

  constructor(public game: Game) {}

  onCellClick(row: number, col: number): void {

    if (this.game.gameOver) return;

    const cell = this.game.board[row][col];

    // If no piece is selected, select one
    if (!this.game.selectedPiece) {

      this.game.selectPiece(row, col);

      return;
    }

    // If another own piece is clicked, select that piece
    if (cell.startsWith(this.game.currentPlayer)) {

      this.game.selectPiece(row, col);

      return;
    }

    // Otherwise, attempt to move
    this.game.movePiece(row, col);
  }

  isSelected(rowIndex: number, colIndex: number): boolean {

    return (
      this.game.selectedPiece?.row === rowIndex &&
      this.game.selectedPiece?.col === colIndex
    );
  }

  resetGame(): void {

    this.game.initializeBoard();
  }
}
