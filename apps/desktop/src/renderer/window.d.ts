interface Window {
  oneMeet?: {
    app: {
      getVersion(): Promise<string>;
    };
  };
}
