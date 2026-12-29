import general from './controls-general.mjs';
import actions from './controls-actions.mjs';
import navigation from './controls-navigation.mjs';
import social from './controls-social.mjs';
import files from './controls-files.mjs';
import ui from './interface.mjs';
import editing from './edit-actions.mjs';
import users from './user-actions.mjs';
import documents from './file-actions.mjs';

export default [
  ...general, ...ui, ...actions, ...editing, ...navigation,
  ...social, ...users, ...files, ...documents,
];
