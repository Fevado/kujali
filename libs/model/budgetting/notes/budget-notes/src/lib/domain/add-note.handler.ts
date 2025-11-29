import { FunctionHandler, FunctionContext } from '@ngfi/functions';
import { HandlerTools } from '@iote/cqrs';

import { AddNoteToBudgetCommand } from './add-note.command';
import { AddNoteToBudgetResult } from './add-note.command';

/**
 * Generic command handler interface
 */
export interface ICommandHandler<TCommand> {
  execute(command: TCommand): Promise<void>;
}

/**
 * @class AddNoteToBudgetHandler
 *
 * Step 1. Validate command data
 *
 * Step 2. Get repository from tools
 *
 * Step 3. Create and persist note
 *
 * @returns AddNoteToBudgetResult with success status and noteId or error
 */
export class AddNoteToBudgetHandler extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult>
{
  public async execute(command: AddNoteToBudgetCommand, context: FunctionContext, tools: HandlerTools): Promise<AddNoteToBudgetResult>
  {
    tools.Logger.log(() => `[AddNoteToBudgetHandler].execute: Adding note to budget: ${command.budgetId}`);

    // Step 1. Validate command data
    if (!command.budgetId || command.budgetId.trim() === '') {
      tools.Logger.error(() => "Budget ID is required");
      return {
        success: false,
        error: 'Budget ID is required'
      };
    }

    if (!command.noteContent || command.noteContent.trim() === '') {
      tools.Logger.error(() => "Note content cannot be empty");
      return {
        success: false,
        error: 'Note content cannot be empty'
      };
    }

    if (!command.authorId || command.authorId.trim() === '') {
      tools.Logger.error(() => "Author ID is required");
      return {
        success: false,
        error: 'Author ID is required'
      };
    }

    try {
      // Step 2. Get repository from tools
      const repository = tools.getRepository();

      // Create note object
      const noteId = this._generateNoteId();
      const note = {
        id: noteId,
        budgetId: command.budgetId,
        content: command.noteContent,
        authorId: command.authorId,
        createdAt: command.createdAt || new Date(),
        updatedAt: new Date()
      };

      tools.Logger.log(() => `Creating note with ID: ${noteId}`);

      // Step 3. Create and persist note
      await repository.addNote(note);

      tools.Logger.log(() => "Note added successfully! 🎉");

      return {
        success: true,
        noteId: noteId
      };

    } catch (error) {
      tools.Logger.error(() => `Failed to add note: ${error}`);
      return {
        success: false,
        error: `Failed to add note: ${error.message}`
      };
    }
  }

  /**
   * Generate a unique note ID
   */
  private _generateNoteId(): string {
    return `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}