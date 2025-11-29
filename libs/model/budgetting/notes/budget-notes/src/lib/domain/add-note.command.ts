/**
 * Command to add a note to a budget
 */
export class AddNoteToBudgetCommand {
    constructor(
      public readonly budgetId: string,
      public readonly noteContent: string,
      public readonly authorId: string,
      public readonly createdAt?: Date
    ) {
      this.createdAt = createdAt || new Date();
    }
  }
  
  /**
   * Result returned after adding a note
   */
  export interface AddNoteToBudgetResult {
    success: boolean;
    noteId?: string;
    error?: string;
  }