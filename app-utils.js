window.ProposalUtils = {
  wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  formatTime(date, options) {
    return new Intl.DateTimeFormat('en-US', options).format(date);
  }
};
