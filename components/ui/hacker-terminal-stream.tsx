'use client';

const HACKING_COMMAND_BLOCKS = [
	'root@system:~# nmap -sS -A -T4 -p 22,80,443,8080,5432 10.0.12.0/24',
	'[+] Starting Nmap 7.94 scan at 2026-09-13 01:28 UTC',
	'[+] Host 10.0.12.44 is up (0.00038s latency). 5 ports open: SSH, HTTP, HTTPS, POSTGRES, REDIS',
	'krish@system:~$ python3 -m neural_core.train --arch transformer_v4 --batch 128 --epochs 500',
	'[CUDA] Device 0: NVIDIA A100-SXM4-80GB | Memory Allocated: 42.8 GB / 80 GB [VRAM ACTIVE]',
	'[TRAIN] Epoch [342/500] Step [2400/3500] | loss: 0.0021 | val_loss: 0.0024 | acc: 99.41%',
	'[OPT] Learning rate scheduled: cosine_decay(3.2e-5) | Grad norm: 0.84 | converged=TRUE',
	'root@system:~# tcpdump -i eth0 -nn -s0 "tcp[tcpflags] & (tcp-syn) != 0" -c 16',
	'01:28:22.408192 IP 192.168.1.104.54228 > 10.0.12.44.443: Flags [S], seq 3829104819',
	'01:28:22.408254 IP 10.0.12.44.443 > 192.168.1.104.54228: Flags [S.], ack 3829104820',
	'krish@system:~$ cat /sys/kernel/security/apparmor/profiles | grep "enforce"',
	'[SYS_METRIC] CPU load: 14.2% | VRAM: 53.5% | Thermal: 48°C | PIDs: 312 active | IOPS: 42k',
	'root@system:~# openssl s_client -connect cluster.internal:443 -tls1_3',
	'[SSL_TRACE] Handshake cipher suite: TLS_AES_256_GCM_SHA384 (256-bit)',
	'[SSL_TRACE] Verified certificate chain depth: 3 | CN=krishpaul-ml-engine [SECURE_OK]',
	'krish@system:~$ docker ps --format "table {{.ID}}\\t{{.Image}}\\t{{.Status}}\\t{{.Ports}}"',
	'7f9a1c2e4b8d   predictive-manifold:v2   Up 24 hours   0.0.0.0:8080->8080/tcp',
	'3b5e8a1d9c2f   spark-master:3.4.1       Up 5 days     0.0.0.0:7077->7077/tcp',
	'9a4b2c8e1f0d   redis-cluster-cache:7.0  Up 12 days    0.0.0.0:6379->6379/tcp',
	'root@system:~# strace -p 8842 -e trace=network,memory -s 64',
	'recvfrom(7, "GET /api/v1/inference HTTP/1.1\\r\\n", 64, 0, NULL, NULL) = 33',
	'mmap(NULL, 1048576, PROT_READ|PROT_WRITE, MAP_PRIVATE|MAP_ANONYMOUS, -1, 0) = 0x7f8e34000',
	'krish@system:~$ git log -n 4 --pretty=format:"%h %ad | %s" --date=short',
	'a9f14cb 2026-09-12 | feat(neural): optimize latent manifold projection layers',
	'82d71ee 2026-09-11 | perf(etl): vectorized pipeline with polars & arrow zero-copy',
	'3c4901a 2026-09-09 | chore(infra): configure distributed redis tensor caching cluster',
	'root@system:~# iptables -L INPUT -n -v --line-numbers | head -n 6',
	'1   1428   124K ACCEPT     all  --  lo     *       0.0.0.0/0            0.0.0.0/0',
	'2    840    67K ACCEPT     tcp  --  *      *       0.0.0.0/0            0.0.0.0/0  tcp dpt:22',
	'krish@system:~$ curl -s https://telemetry.cluster.internal/healthz | jq .',
	'{ "status": "OPTIMAL", "latency_ms": 1.2, "nodes_online": 16, "pipeline": "ACTIVE" }',
	'[0x7FFF5FBFFD20] 48 89 E5 48 83 EC 20 48 89 7D E8 48 8B 45 E8 48 8B 00 0F 1F',
	'[0x7FFF5FBFFD30] 48 89 45 F8 48 8B 45 F8 48 83 C0 08 48 89 45 F0 48 8B C7 90',
	'[MEM_DUMP] Segment: 0x00007fffa8000000 - 0x00007fffa8001000 (Protection: RWX)',
	'root@system:~# systemctl status neural-worker-pool.service',
	'● neural-worker-pool.service - High-Throughput Inference Engine Worker Pool',
	'   Loaded: loaded (/lib/systemd/system/neural-worker-pool.service; enabled)',
	'   Active: active (running) since Fri 2026-09-11 08:00:14 UTC; 2 days ago',
	'   Main PID: 10492 (python3) | Memory: 18.4G / 64.0G | Threads: 96',
	'root@system:~# hydra -l krish -P /usr/share/wordlists/keys.lst ssh://target.infra:2222',
	'[DATA_FEED] Consumed 1,420,000 Kafka streaming events from topic: sensors-stream',
	'[INTRUSION_GUARD] Port knock sequence detected: 1024 -> 2048 -> 4096 [ACCESS_GRANTED]',
	'krish@system:~$ ssh-keygen -t ed25519 -f ~/.ssh/cluster_auth -C "krishpaul@core.node"',
	'Your public key has been saved in /home/krish/.ssh/cluster_auth.pub [SHA256:4a8b...]',
	'[BACKWARD_PASS] Gradient descent iteration 18452 complete | norm=0.0019 | step_time=12ms',
];

// Double the array for seamless CSS loop
const LOOPED_COMMANDS = [...HACKING_COMMAND_BLOCKS, ...HACKING_COMMAND_BLOCKS];

function renderLines(items: string[], keyPrefix: string) {
	return items.map((line, idx) => (
		<div
			key={`${keyPrefix}-${idx}`}
			className={`truncate ${
				line.startsWith('root@')
					? 'text-cyan-300 font-bold drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]'
					: line.startsWith('krish@')
					? 'text-emerald-300 font-bold drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]'
					: line.startsWith('[TRAIN]') || line.startsWith('[+]') || line.startsWith('[CUDA]')
					? 'text-emerald-400 font-semibold'
					: line.startsWith('[0x') || line.startsWith('[MEM') || line.startsWith('[SSL')
					? 'text-purple-300'
					: 'text-slate-300/85'
			}`}
		>
			{line}
		</div>
	));
}

export function HackerTerminalStream() {
	return (
		<div
			aria-hidden="true"
			className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0 bg-[#080B10]"
		>
			{/* High-visibility multi-column Hollywood Terminal Command Streams spanning the entire screen */}
			<div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 sm:px-8 py-4 opacity-[0.62] font-mono text-[11px] sm:text-xs leading-[1.65]">
				{/* Column 1 */}
				<div className="overflow-hidden">
					<div className="terminal-stream-col-1 flex flex-col space-y-1">
						{renderLines(LOOPED_COMMANDS, 'col1')}
					</div>
				</div>

				{/* Column 2 (Tablet & Desktop) */}
				<div className="hidden md:block overflow-hidden">
					<div className="terminal-stream-col-2 flex flex-col space-y-1">
						{renderLines([...LOOPED_COMMANDS.slice(10), ...LOOPED_COMMANDS.slice(0, 10)], 'col2')}
					</div>
				</div>

				{/* Column 3 (Desktop) */}
				<div className="hidden lg:block overflow-hidden">
					<div className="terminal-stream-col-3 flex flex-col space-y-1">
						{renderLines([...LOOPED_COMMANDS.slice(20), ...LOOPED_COMMANDS.slice(0, 20)], 'col3')}
					</div>
				</div>

				{/* Column 4 (Widescreen) */}
				<div className="hidden xl:block overflow-hidden">
					<div className="terminal-stream-col-4 flex flex-col space-y-1">
						{renderLines([...LOOPED_COMMANDS.slice(30), ...LOOPED_COMMANDS.slice(0, 30)], 'col4')}
					</div>
				</div>
			</div>

			{/* Faint CRT Scanlines Overlay */}
			<div className="absolute inset-0 scanlines opacity-35" />

			{/* Subtle edge vignette for comfortable contrast without hiding commands */}
			<div className="absolute inset-0 bg-gradient-to-b from-[#080B10]/50 via-transparent to-[#080B10]/50 pointer-events-none" />
			<div className="absolute inset-0 bg-gradient-to-r from-[#080B10]/40 via-transparent to-[#080B10]/40 pointer-events-none" />
		</div>
	);
}
