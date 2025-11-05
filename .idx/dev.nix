{ pkgs, ... }: {
  channel = "stable-23.11";
  packages = [
    pkgs.nodejs_20
  ];
  idx.previews = [
    {
      command = "npm i && npm run dev";
      manager = "web";
    }
  ];
}
