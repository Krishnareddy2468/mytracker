import type { LinuxSnippet } from "./types";

// From the "Linux Shell Scripting Cheat Sheet for System Administrators".
export const LINUX_CHEATSHEET: LinuxSnippet[] = [
  {
    id: "lx1",
    title: "Basic script structure",
    snippet: '#!/bin/bash\n# This is a comment\necho "Hello World"\n\n# Run:\nchmod +x script.sh\n./script.sh',
    note: "Every script starts with a shebang line. chmod +x makes it executable before you can run it with ./script.sh.",
  },
  {
    id: "lx2",
    title: "Variables",
    snippet: 'name="Manikandan"\nserver="Linux"\necho "Hello $name"\necho "Welcome to $server server"',
    note: "No spaces around =. Reference a variable with $name; wrap in quotes to avoid word-splitting issues.",
  },
  {
    id: "lx3",
    title: "User input",
    snippet: 'echo "Enter your name:"\nread name\necho "Hello $name"\n\n# Inline:\nread -p "Enter server name: " server',
    note: "read waits for stdin input. read -p shows a prompt and reads into the variable in one line.",
  },
  {
    id: "lx4",
    title: "Command line arguments",
    snippet: 'echo "First argument: $1"\necho "Second argument: $2"\necho "Total arguments: $#"\n\n# Run: ./script.sh linux aws',
    note: "$1, $2... are positional args; $# is the count. Useful for parameterizing scripts instead of hardcoding values.",
  },
  {
    id: "lx5",
    title: "If / else condition",
    snippet: 'read -p "Enter number: " num\nif [ $num -gt 10 ]\nthen\n  echo "Number greater than 10"\nelse\n  echo "Number less than or equal to 10"\nfi',
    note: "-gt/-lt/-eq are numeric comparisons inside [ ]. Always leave spaces around the brackets and operators.",
  },
  {
    id: "lx6",
    title: "For loop",
    snippet: 'for i in 1 2 3 4 5\ndo\n  echo "Number: $i"\ndone',
    note: "Iterates over a fixed list. Combine with seq 1 100 or a glob like *.log to loop over ranges or files.",
  },
  {
    id: "lx7",
    title: "Loop through files",
    snippet: 'for file in *.log\ndo\n  echo "Processing $file"\ndone',
    note: "Glob patterns expand to matching filenames in the current directory — a common pattern for batch log processing.",
  },
  {
    id: "lx8",
    title: "While loop",
    snippet: 'count=1\nwhile [ $count -le 5 ]\ndo\n  echo "Count: $count"\n  ((count++))\ndone',
    note: "Runs until the condition is false. ((count++)) is arithmetic evaluation, used for counters.",
  },
  {
    id: "lx9",
    title: "Read a file line by line",
    snippet: 'while read server\ndo\n  echo "Server: $server"\ndone < servers.txt',
    note: "Redirecting a file into a while read loop is the standard pattern for processing text files line by line.",
  },
  {
    id: "lx10",
    title: "Case statement",
    snippet: 'read -p "Enter option (start/stop): " option\ncase $option in\nstart) echo "Starting service" ;;\nstop) echo "Stopping service" ;;\n*) echo "Invalid option" ;;\nesac',
    note: "Cleaner than a long if/elif chain for menu-style branching. *) is the default/fallback case.",
  },
  {
    id: "lx11",
    title: "Functions",
    snippet: 'greet() {\n  echo "Hello $1"\n}\n\ngreet Manikandan',
    note: "Functions take positional args just like the script itself ($1, $2...). Define before first use.",
  },
  {
    id: "lx12",
    title: "File existence check",
    snippet: 'file="/etc/passwd"\nif [ -f $file ]\nthen\n  echo "File exists"\nelse\n  echo "File not found"\nfi',
    note: "-f tests for a regular file, -d for a directory, -x for executable. Core building block for defensive scripts.",
  },
  {
    id: "lx13",
    title: "Disk usage monitoring (real scenario)",
    snippet: 'THRESHOLD=80\nusage=$(df -h / | awk \'NR==2 {print $5}\' | sed \'s/%//\')\nif [ $usage -gt $THRESHOLD ]\nthen\n  echo "Disk usage critical: $usage%"\nelse\n  echo "Disk usage normal: $usage%"\nfi',
    note: "Combines df, awk (extract the 5th column of the 2nd line), and sed (strip the % sign) — a classic ops monitoring one-liner pattern.",
  },
  {
    id: "lx14",
    title: "Service status check",
    snippet: 'service="sshd"\nsystemctl is-active --quiet $service\nif [ $? -eq 0 ]\nthen\n  echo "$service is running"\nelse\n  echo "$service is not running"\nfi',
    note: "$? holds the exit code of the last command (0 = success). systemctl is-active --quiet is the standard scriptable health check.",
  },
  {
    id: "lx15",
    title: "Log monitoring",
    snippet: 'log="/var/log/messages"\ngrep "error" $log',
    note: "Grepping logs for keywords is the simplest form of monitoring — pair with cron for periodic checks or tail -f for live watching.",
  },
  {
    id: "lx16",
    title: "Menu-driven script",
    snippet: 'echo "1. Disk Usage"\necho "2. Memory Usage"\necho "3. Uptime"\nread -p "Choose option: " opt\ncase $opt in\n1) df -h ;;\n2) free -m ;;\n3) uptime ;;\n*) echo "Invalid option" ;;\nesac',
    note: "Combines read -p with case to build a simple interactive admin tool — a common structure for internal ops scripts.",
  },
  {
    id: "lx17",
    title: "Cron automation",
    snippet: "crontab -e\n\n# Run backup daily at 2AM:\n0 2 * * * /home/admin/backup.sh",
    note: "Cron fields are minute hour day month weekday. crontab -e opens the current user's crontab for editing.",
  },
  {
    id: "lx18",
    title: "Backup script",
    snippet: 'backup_dir="/backup"\nsrc="/etc"\ntar -czf $backup_dir/etc_backup.tar.gz $src\necho "Backup completed"',
    note: "tar -czf creates a gzip-compressed archive. Pair with cron for scheduled, unattended backups.",
  },
  {
    id: "lx19",
    title: "Server availability check",
    snippet: 'for server in web01 web02 db01\ndo\n  ping -c 1 $server > /dev/null\n  if [ $? -eq 0 ]\n  then\n    echo "$server reachable"\n  else\n    echo "$server unreachable"\n  fi\ndone',
    note: "ping -c 1 sends a single probe; redirecting output to /dev/null keeps the script's own output clean while still checking $?.",
  },
  {
    id: "lx20",
    title: "Best practices checklist",
    snippet: "#!/bin/bash\n# ...\n./script.sh >> script.log 2>&1",
    note: "Always start with #!/bin/bash, validate user input, use meaningful variable names, log output in production scripts, and redirect both stdout and stderr (2>&1) to a log file.",
  },
];
