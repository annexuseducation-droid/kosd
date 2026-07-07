/* ==========================================================================
   DATA MODEL
   --------------------------------------------------------------------------
   Everything the app shows lives in DB below. To add or edit content, only
   this section needs to change — the rendering code further down reads
   whatever is here automatically.

   Structure:
   DB[subjectKey] = {
     label: "Display name shown in the subject dropdown",
     chapters: [
       {
         id: "unique-id",
         title: "Chapter title",
         mcqs:  [ { q: "...", options: ["A","B","C","D"], answer: 0 }, ... ],
         short: [ { q: "...", a: "Answer text. Can include multiple sentences." }, ... ],
         long:  [ { q: "...", a: "Longer answer text." }, ... ]
       },
       ...
     ]
   }

   To extend to other subjects/classes later, just add another key, e.g.
   DB.phy11 = { label: "Physics — Class 11", chapters: [ ... ] };
   and it will show up automatically once added to the <select> in index.html.
   ========================================================================== */

const DB = {
  cs11: {
    label: "Computer Science — Class 11",
    chapters: [
      {
        id: "ch1",
        title: "computer system",
        mcqs: [
          { q: "Which of the following is an example of an input device?", options: ["Monitor", "Printer", "Scanner", "Speaker"], answer: 2 },
          { q: "The smallest unit of data a computer can store is called a:", options: ["Byte", "Bit", "Nibble", "Word"], answer: 1 },
          { q: "Which memory is volatile, meaning it loses data when power is off?", options: ["ROM", "RAM", "Hard Disk", "Flash Drive"], answer: 1 },
          { q: "Software that manages computer hardware and provides common services for programs is called:", options: ["Application Software", "Operating System", "Utility Program", "Firmware"], answer: 1 },
          { q: "1 Terabyte is equal to:", options: ["1000 Megabytes", "1000 Gigabytes", "1000 Kilobytes", "1000 Bytes"], answer: 1 }
        ],
        short: [
          { q: "Differentiate between hardware and software.", a: "<p>Hardware refers to the physical, tangible parts of a computer system — for example the CPU, monitor, keyboard, and hard disk. Software refers to the set of instructions (programs) that tell the hardware what to do, such as an operating system or a word processor. Hardware can be seen and touched, while software cannot; it exists as code stored on hardware.</p>" },
          { q: "What is the difference between data and information?", a: "<p>Data is raw, unprocessed facts and figures with no context on their own, such as a list of numbers. Information is data that has been processed, organized, and given context so that it becomes meaningful and useful for decision-making, such as a report summarizing those numbers.</p>" },
          { q: "List any three applications of computers in daily life.", a: "<ul><li>Education — online classes, research, and digital learning material.</li><li>Banking — ATMs, mobile banking, and online fund transfers.</li><li>Healthcare — patient record management and diagnostic imaging.</li></ul>" }
        ],
        long: [
          { q: "Explain the basic components of a computer system with the help of a block diagram.", a: "<p>A computer system is generally divided into four basic components: Input Unit, Central Processing Unit (CPU), Output Unit, and Storage/Memory Unit.</p><p>The <strong>Input Unit</strong> accepts data and instructions from the user through devices such as a keyboard, mouse, or scanner and converts them into a machine-readable form. The <strong>CPU</strong>, often called the brain of the computer, consists of the Arithmetic Logic Unit (ALU) which performs calculations and comparisons, and the Control Unit (CU) which directs the operation of the whole system. The <strong>Memory Unit</strong> temporarily or permanently stores data, instructions, and results — primary memory (RAM/ROM) for active use and secondary memory (hard disk, SSD) for long-term storage. Finally, the <strong>Output Unit</strong> presents processed information to the user through devices such as a monitor or printer.</p><p>These four units work together in a cycle: input is accepted, processed by the CPU using memory as needed, and the result is displayed as output.</p>" },
          { q: "Discuss the positive and negative impacts of Information Technology on society.", a: "<p><strong>Positive impacts:</strong> IT has made communication instant through email and messaging apps, improved access to education via e-learning platforms, streamlined business operations through automation, and improved healthcare through better record-keeping and diagnostic tools.</p><p><strong>Negative impacts:</strong> Overreliance on technology can reduce face-to-face social interaction, cybercrime and data privacy risks have increased, excessive screen time can affect health, and automation can displace certain categories of jobs.</p><p>Overall, IT's impact depends heavily on how responsibly it is used and regulated by individuals, organizations, and governments.</p>" }
        ]
      },
      {
        id: "ch2",
        title: "computational thinking and problem solving",
        mcqs: [
          { q: "The binary equivalent of decimal number 13 is:", options: ["1101", "1110", "1011", "1100"], answer: 0 },
          { q: "How many digits are used in the hexadecimal number system?", options: ["2", "8", "10", "16"], answer: 3 },
          { q: "The output of an AND gate is 1 only when:", options: ["Any one input is 1", "All inputs are 1", "All inputs are 0", "Any one input is 0"], answer: 1 },
          { q: "Which gate is known as a universal gate?", options: ["AND", "OR", "NAND", "NOT"], answer: 2 },
          { q: "The octal number system has a base of:", options: ["2", "8", "10", "16"], answer: 1 }
        ],
        short: [
          { q: "Convert the decimal number 45 into binary.", a: "<p>45 in decimal converts to <strong>101101</strong> in binary.</p><p>Working: 45 ÷ 2 = 22 remainder 1; 22 ÷ 2 = 11 remainder 0; 11 ÷ 2 = 5 remainder 1; 5 ÷ 2 = 2 remainder 1; 2 ÷ 2 = 1 remainder 0; 1 ÷ 2 = 0 remainder 1. Reading remainders bottom to top gives 101101.</p>" },
          { q: "What is a logic gate? Name any two basic logic gates.", a: "<p>A logic gate is an electronic circuit that performs a basic logical operation on one or more binary inputs and produces a single binary output. Two basic logic gates are the <strong>AND gate</strong> and the <strong>OR gate</strong>.</p>" },
          { q: "Differentiate between binary and hexadecimal number systems.", a: "<p>The binary number system uses only two digits, 0 and 1, and has a base of 2. The hexadecimal number system uses sixteen symbols, 0–9 and A–F, and has a base of 16. Hexadecimal is often used to represent binary values more compactly, since each hex digit represents exactly four binary digits.</p>" }
        ],
        long: [
          { q: "Explain the rules and truth tables of AND, OR, and NOT gates.", a: "<p><strong>AND gate:</strong> Output is 1 only when both inputs are 1; otherwise the output is 0. Truth table: 0,0→0; 0,1→0; 1,0→0; 1,1→1.</p><p><strong>OR gate:</strong> Output is 1 if at least one input is 1. Truth table: 0,0→0; 0,1→1; 1,0→1; 1,1→1.</p><p><strong>NOT gate:</strong> This is a single-input gate that simply inverts the input. Truth table: input 0→ output 1; input 1→ output 0.</p><p>These three gates form the foundation from which all other logic gates and digital circuits, including adders and memory elements, can be built.</p>" },
          { q: "Convert the decimal number 156 into binary, octal, and hexadecimal, showing all steps.", a: "<p><strong>Binary:</strong> Repeated division by 2 gives 10011100.</p><p><strong>Octal:</strong> Repeated division by 8 gives 234 (156 ÷ 8 = 19 remainder 4; 19 ÷ 8 = 2 remainder 3; 2 ÷ 8 = 0 remainder 2 → read as 234).</p><p><strong>Hexadecimal:</strong> Repeated division by 16 gives 9C (156 ÷ 16 = 9 remainder 12(C); 9 ÷ 16 = 0 remainder 9 → read as 9C).</p>" }
        ]
      },
      {
        id: "ch3",
        title: "programming fundamentals",
        mcqs: [
          { q: "Which unit of the CPU performs arithmetic and logical operations?", options: ["Control Unit", "ALU", "Register", "Cache"], answer: 1 },
          { q: "Which of the following is the fastest type of memory?", options: ["Cache Memory", "RAM", "Hard Disk", "Optical Disk"], answer: 0 },
          { q: "The set of wires that carries data, address, and control signals between components is called a:", options: ["Register", "Bus", "Port", "Socket"], answer: 1 },
          { q: "Which register holds the address of the next instruction to be executed?", options: ["Accumulator", "Program Counter", "Instruction Register", "Memory Data Register"], answer: 1 },
          { q: "Von Neumann architecture stores which of the following in the same memory?", options: ["Only data", "Only instructions", "Both data and instructions", "Neither data nor instructions"], answer: 2 }
        ],
        short: [
          { q: "What is the function of the Control Unit in a CPU?", a: "<p>The Control Unit directs and coordinates the activities of the entire computer system. It fetches instructions from memory, decodes them, and generates the control signals needed to execute them, ensuring that data flows correctly between the CPU, memory, and input/output devices.</p>" },
          { q: "Differentiate between primary and secondary memory.", a: "<p>Primary memory (such as RAM) is directly accessible to the CPU, is generally faster, and is often volatile — its contents are lost when power is switched off. Secondary memory (such as a hard disk or SSD) is used for permanent, long-term storage, is slower to access than primary memory, and retains data even without power.</p>" },
          { q: "What is a register? Name any two registers used in a CPU.", a: "<p>A register is a small, high-speed storage location inside the CPU used to hold data temporarily during processing. Two commonly used registers are the <strong>Accumulator</strong>, which holds intermediate arithmetic results, and the <strong>Program Counter</strong>, which holds the address of the next instruction to execute.</p>" }
        ],
        long: [
          { q: "Describe the Von Neumann model of computer architecture with its main components.", a: "<p>The Von Neumann architecture describes a computer design where both data and program instructions are stored in the same memory unit and are fetched using the same bus, one at a time. Its main components are the <strong>CPU</strong> (containing the Control Unit and ALU), <strong>Memory</strong> (storing both instructions and data), and <strong>Input/Output devices</strong>, all connected via a shared system bus.</p><p>The CPU works on a repeated fetch–decode–execute cycle: it fetches an instruction from memory, decodes what operation it represents, and executes it, often reading or writing data from memory as part of this process. Because instructions and data share the same memory and bus, this design is simple and cost-effective, though it can create a bottleneck since only one item can be fetched at a time — a limitation often called the Von Neumann bottleneck.</p>" },
          { q: "Explain the fetch–decode–execute cycle of a CPU with the role of relevant registers.", a: "<p>The fetch–decode–execute cycle is the basic operational cycle by which a CPU processes instructions.</p><p><strong>Fetch:</strong> The address held in the Program Counter (PC) is sent to memory, and the instruction stored at that address is copied into the Instruction Register (IR). The PC is then incremented to point to the next instruction.</p><p><strong>Decode:</strong> The Control Unit interprets the instruction in the IR to determine what operation is required and which data or registers are involved.</p><p><strong>Execute:</strong> The Control Unit generates the necessary signals, and the ALU (if needed) performs the required arithmetic or logical operation, with results typically placed in the Accumulator or written back to memory.</p><p>This cycle repeats continuously as long as the computer is running, allowing it to process one instruction after another.</p>" }
        ]
      },
      {
        id: "ch4",
        title: "Data and analysis",
        mcqs: [
          { q: "A network confined to a small geographical area, like a single building, is called a:", options: ["WAN", "LAN", "MAN", "PAN"], answer: 1 },
          { q: "Which device connects multiple networks and directs data packets between them based on IP address?", options: ["Switch", "Hub", "Router", "Repeater"], answer: 2 },
          { q: "In which network topology are all devices connected to a single central cable?", options: ["Star", "Bus", "Ring", "Mesh"], answer: 1 },
          { q: "The full form of ISP is:", options: ["Internet Service Provider", "Internal System Process", "Internet System Path", "Integrated Service Point"], answer: 0 },
          { q: "Which of the following transmission media is least affected by electromagnetic interference?", options: ["Twisted Pair Cable", "Coaxial Cable", "Fiber Optic Cable", "Radio Waves"], answer: 2 }
        ],
        short: [
          { q: "Differentiate between LAN and WAN.", a: "<p>A LAN (Local Area Network) covers a small geographical area, such as a single office or school building, and typically offers high data transfer speeds at low cost. A WAN (Wide Area Network) spans large geographical distances, potentially connecting cities or countries, and generally relies on public or leased telecommunication links, making it comparatively slower and more expensive to maintain.</p>" },
          { q: "What is network topology? Name any two common topologies.", a: "<p>Network topology refers to the physical or logical arrangement of devices and connections in a network. Two common topologies are the <strong>Star topology</strong>, where all devices connect to a central hub or switch, and the <strong>Bus topology</strong>, where all devices share a single common communication line.</p>" },
          { q: "What is the function of a router in a network?", a: "<p>A router connects two or more different networks together and directs data packets between them, choosing the most efficient path based on the destination IP address. It commonly connects a home or office LAN to the wider Internet (a WAN).</p>" }
        ],
        long: [
          { q: "Explain any three network topologies with their advantages and disadvantages.", a: "<p><strong>Star Topology:</strong> All devices connect individually to a central hub or switch. Advantage: if one cable fails, only that device is affected, making it easy to troubleshoot. Disadvantage: if the central hub fails, the entire network goes down.</p><p><strong>Bus Topology:</strong> All devices share a single central cable (the backbone). Advantage: it requires less cabling and is simple to install. Disadvantage: a break anywhere in the main cable can disable the whole network, and performance degrades as more devices are added.</p><p><strong>Ring Topology:</strong> Each device is connected to exactly two others, forming a circular data path. Advantage: data flows in a predictable, organized manner without collisions. Disadvantage: a failure in any single device or connection can disrupt the entire ring unless a dual-ring design is used.</p>" },
          { q: "Describe the OSI model briefly and explain the purpose of any three of its layers.", a: "<p>The OSI (Open Systems Interconnection) model is a conceptual framework that divides network communication into seven layers, each responsible for a specific function, from the physical transmission of bits up to the applications people use.</p><p><strong>Physical Layer:</strong> Deals with the actual transmission of raw bits over a physical medium such as cables or radio signals, defining voltage levels, cabling, and connectors.</p><p><strong>Network Layer:</strong> Responsible for logical addressing and routing, deciding the best path for data packets to travel from source to destination across multiple networks — this is where IP addressing operates.</p><p><strong>Application Layer:</strong> The topmost layer, closest to the end user, providing network services directly to applications such as web browsers and email clients, using protocols like HTTP and SMTP.</p><p>By dividing communication into layers, the OSI model allows different technologies and vendors to interoperate as long as each layer follows the agreed standards.</p>" }
        ]
      },
      {
        id: "ch5",
        title: "Applications of computer science",
        mcqs: [
          { q: "Which of the following is NOT an operating system?", options: ["Windows", "Linux", "Oracle", "macOS"], answer: 2 },
          { q: "An operating system that allows multiple users to access the system at the same time is called:", options: ["Batch OS", "Time-Sharing OS", "Real-Time OS", "Single-User OS"], answer: 1 },
          { q: "The part of the operating system that always remains in main memory is called the:", options: ["Shell", "Kernel", "Utility", "BIOS"], answer: 1 },
          { q: "Which scheduling algorithm allocates the CPU to the process that arrived first?", options: ["Shortest Job First", "Round Robin", "First Come First Served", "Priority Scheduling"], answer: 2 },
          { q: "Virtual memory is used mainly to:", options: ["Increase CPU speed", "Simulate additional RAM using disk space", "Replace ROM", "Speed up printing"], answer: 1 }
        ],
        short: [
          { q: "What is an operating system? State two of its main functions.", a: "<p>An operating system is system software that acts as an interface between the computer hardware and the user, managing resources and enabling other programs to run. Two of its main functions are <strong>process management</strong> — scheduling and controlling the execution of programs — and <strong>memory management</strong> — allocating and tracking the use of main memory among running processes.</p>" },
          { q: "Differentiate between a single-user and a multi-user operating system.", a: "<p>A single-user operating system is designed to serve only one user at a time and allocates all system resources to that user's tasks, as seen in most personal computers. A multi-user operating system allows multiple users to access system resources simultaneously, typically through separate terminals or remote connections, and must manage resource sharing and security between users.</p>" },
          { q: "What is the kernel of an operating system?", a: "<p>The kernel is the core component of an operating system that remains loaded in main memory at all times while the computer is running. It manages the system's resources — CPU, memory, and devices — and controls communication between hardware and software.</p>" }
        ],
        long: [
          { q: "Explain the main functions of an operating system in detail.", a: "<p>An operating system performs several essential functions that allow a computer to run efficiently and allow users to interact with it:</p><p><strong>Process Management:</strong> The OS creates, schedules, and terminates processes, deciding which process gets access to the CPU and for how long, ensuring fair and efficient use of processing power.</p><p><strong>Memory Management:</strong> It allocates main memory to processes as needed, keeps track of which parts of memory are in use, and reclaims memory once a process finishes, often using techniques like virtual memory to simulate more RAM than is physically available.</p><p><strong>File Management:</strong> The OS organizes data into files and directories, controlling how they are created, stored, retrieved, and protected from unauthorized access.</p><p><strong>Device Management:</strong> It manages communication between the computer and peripheral devices such as printers, keyboards, and storage drives through device drivers.</p><p><strong>Security and Access Control:</strong> The OS protects the system and its data from unauthorized access through user accounts, passwords, and permission settings.</p>" },
          { q: "Compare batch operating systems, time-sharing operating systems, and real-time operating systems.", a: "<p><strong>Batch Operating System:</strong> Jobs are collected into groups (batches) and processed one after another without user interaction during execution. It is efficient for large, repetitive jobs like payroll processing but offers no immediate feedback to users.</p><p><strong>Time-Sharing Operating System:</strong> The CPU's time is divided into small slices and shared among multiple users or programs in rapid rotation, giving each user the impression of having exclusive access to the system. This improves interactivity and resource utilization compared to batch systems.</p><p><strong>Real-Time Operating System:</strong> Designed to process input and produce output within a strictly defined, often very short, time constraint. These are used in critical applications such as medical monitoring equipment or industrial control systems, where delayed response could cause serious problems.</p><p>The key difference lies in responsiveness and guarantees: batch systems prioritize throughput, time-sharing systems prioritize fair interactive access, and real-time systems prioritize guaranteed response time.</p>" }
        ]
      },
      
      
      {
        id: "ch6",
        title: "digital literacy",
        mcqs: [
          { q: "Which of the following is NOT an operating system?", options: ["Windows", "Linux", "Oracle", "macOS"], answer: 2 },
          { q: "An operating system that allows multiple users to access the system at the same time is called:", options: ["Batch OS", "Time-Sharing OS", "Real-Time OS", "Single-User OS"], answer: 1 },
          { q: "The part of the operating system that always remains in main memory is called the:", options: ["Shell", "Kernel", "Utility", "BIOS"], answer: 1 },
          { q: "Which scheduling algorithm allocates the CPU to the process that arrived first?", options: ["Shortest Job First", "Round Robin", "First Come First Served", "Priority Scheduling"], answer: 2 },
          { q: "Virtual memory is used mainly to:", options: ["Increase CPU speed", "Simulate additional RAM using disk space", "Replace ROM", "Speed up printing"], answer: 1 }
        ],
        short: [
          { q: "What is an operating system? State two of its main functions.", a: "<p>An operating system is system software that acts as an interface between the computer hardware and the user, managing resources and enabling other programs to run. Two of its main functions are <strong>process management</strong> — scheduling and controlling the execution of programs — and <strong>memory management</strong> — allocating and tracking the use of main memory among running processes.</p>" },
          { q: "Differentiate between a single-user and a multi-user operating system.", a: "<p>A single-user operating system is designed to serve only one user at a time and allocates all system resources to that user's tasks, as seen in most personal computers. A multi-user operating system allows multiple users to access system resources simultaneously, typically through separate terminals or remote connections, and must manage resource sharing and security between users.</p>" },
          { q: "What is the kernel of an operating system?", a: "<p>The kernel is the core component of an operating system that remains loaded in main memory at all times while the computer is running. It manages the system's resources — CPU, memory, and devices — and controls communication between hardware and software.</p>" }
        ],
        long: [
          { q: "Explain the main functions of an operating system in detail.", a: "<p>An operating system performs several essential functions that allow a computer to run efficiently and allow users to interact with it:</p><p><strong>Process Management:</strong> The OS creates, schedules, and terminates processes, deciding which process gets access to the CPU and for how long, ensuring fair and efficient use of processing power.</p><p><strong>Memory Management:</strong> It allocates main memory to processes as needed, keeps track of which parts of memory are in use, and reclaims memory once a process finishes, often using techniques like virtual memory to simulate more RAM than is physically available.</p><p><strong>File Management:</strong> The OS organizes data into files and directories, controlling how they are created, stored, retrieved, and protected from unauthorized access.</p><p><strong>Device Management:</strong> It manages communication between the computer and peripheral devices such as printers, keyboards, and storage drives through device drivers.</p><p><strong>Security and Access Control:</strong> The OS protects the system and its data from unauthorized access through user accounts, passwords, and permission settings.</p>" },
          { q: "Compare batch operating systems, time-sharing operating systems, and real-time operating systems.", a: "<p><strong>Batch Operating System:</strong> Jobs are collected into groups (batches) and processed one after another without user interaction during execution. It is efficient for large, repetitive jobs like payroll processing but offers no immediate feedback to users.</p><p><strong>Time-Sharing Operating System:</strong> The CPU's time is divided into small slices and shared among multiple users or programs in rapid rotation, giving each user the impression of having exclusive access to the system. This improves interactivity and resource utilization compared to batch systems.</p><p><strong>Real-Time Operating System:</strong> Designed to process input and produce output within a strictly defined, often very short, time constraint. These are used in critical applications such as medical monitoring equipment or industrial control systems, where delayed response could cause serious problems.</p><p>The key difference lies in responsiveness and guarantees: batch systems prioritize throughput, time-sharing systems prioritize fair interactive access, and real-time systems prioritize guaranteed response time.</p>" }
        ]
      },
      
      {
        id: "ch7",
        title: "digital literacy",
        mcqs: [
          { q: "Which of the following is NOT an operating system?", options: ["Windows", "Linux", "Oracle", "macOS"], answer: 2 },
          { q: "An operating system that allows multiple users to access the system at the same time is called:", options: ["Batch OS", "Time-Sharing OS", "Real-Time OS", "Single-User OS"], answer: 1 },
          { q: "The part of the operating system that always remains in main memory is called the:", options: ["Shell", "Kernel", "Utility", "BIOS"], answer: 1 },
          { q: "Which scheduling algorithm allocates the CPU to the process that arrived first?", options: ["Shortest Job First", "Round Robin", "First Come First Served", "Priority Scheduling"], answer: 2 },
          { q: "Virtual memory is used mainly to:", options: ["Increase CPU speed", "Simulate additional RAM using disk space", "Replace ROM", "Speed up printing"], answer: 1 }
        ],
        short: [
          { q: "What is an operating system? State two of its main functions.", a: "<p>An operating system is system software that acts as an interface between the computer hardware and the user, managing resources and enabling other programs to run. Two of its main functions are <strong>process management</strong> — scheduling and controlling the execution of programs — and <strong>memory management</strong> — allocating and tracking the use of main memory among running processes.</p>" },
          { q: "Differentiate between a single-user and a multi-user operating system.", a: "<p>A single-user operating system is designed to serve only one user at a time and allocates all system resources to that user's tasks, as seen in most personal computers. A multi-user operating system allows multiple users to access system resources simultaneously, typically through separate terminals or remote connections, and must manage resource sharing and security between users.</p>" },
          { q: "What is the kernel of an operating system?", a: "<p>The kernel is the core component of an operating system that remains loaded in main memory at all times while the computer is running. It manages the system's resources — CPU, memory, and devices — and controls communication between hardware and software.</p>" }
        ],
        long: [
          { q: "Explain the main functions of an operating system in detail.", a: "<p>An operating system performs several essential functions that allow a computer to run efficiently and allow users to interact with it:</p><p><strong>Process Management:</strong> The OS creates, schedules, and terminates processes, deciding which process gets access to the CPU and for how long, ensuring fair and efficient use of processing power.</p><p><strong>Memory Management:</strong> It allocates main memory to processes as needed, keeps track of which parts of memory are in use, and reclaims memory once a process finishes, often using techniques like virtual memory to simulate more RAM than is physically available.</p><p><strong>File Management:</strong> The OS organizes data into files and directories, controlling how they are created, stored, retrieved, and protected from unauthorized access.</p><p><strong>Device Management:</strong> It manages communication between the computer and peripheral devices such as printers, keyboards, and storage drives through device drivers.</p><p><strong>Security and Access Control:</strong> The OS protects the system and its data from unauthorized access through user accounts, passwords, and permission settings.</p>" },
          { q: "Compare batch operating systems, time-sharing operating systems, and real-time operating systems.", a: "<p><strong>Batch Operating System:</strong> Jobs are collected into groups (batches) and processed one after another without user interaction during execution. It is efficient for large, repetitive jobs like payroll processing but offers no immediate feedback to users.</p><p><strong>Time-Sharing Operating System:</strong> The CPU's time is divided into small slices and shared among multiple users or programs in rapid rotation, giving each user the impression of having exclusive access to the system. This improves interactivity and resource utilization compared to batch systems.</p><p><strong>Real-Time Operating System:</strong> Designed to process input and produce output within a strictly defined, often very short, time constraint. These are used in critical applications such as medical monitoring equipment or industrial control systems, where delayed response could cause serious problems.</p><p>The key difference lies in responsiveness and guarantees: batch systems prioritize throughput, time-sharing systems prioritize fair interactive access, and real-time systems prioritize guaranteed response time.</p>" }
        ]
      },
      
      {
        id: "ch8",
        title: "digital literacy",
        mcqs: [
          { q: "Which of the following is NOT an operating system?", options: ["Windows", "Linux", "Oracle", "macOS"], answer: 2 },
          { q: "An operating system that allows multiple users to access the system at the same time is called:", options: ["Batch OS", "Time-Sharing OS", "Real-Time OS", "Single-User OS"], answer: 1 },
          { q: "The part of the operating system that always remains in main memory is called the:", options: ["Shell", "Kernel", "Utility", "BIOS"], answer: 1 },
          { q: "Which scheduling algorithm allocates the CPU to the process that arrived first?", options: ["Shortest Job First", "Round Robin", "First Come First Served", "Priority Scheduling"], answer: 2 },
          { q: "Virtual memory is used mainly to:", options: ["Increase CPU speed", "Simulate additional RAM using disk space", "Replace ROM", "Speed up printing"], answer: 1 }
        ],
        short: [
          { q: "What is an operating system? State two of its main functions.", a: "<p>An operating system is system software that acts as an interface between the computer hardware and the user, managing resources and enabling other programs to run. Two of its main functions are <strong>process management</strong> — scheduling and controlling the execution of programs — and <strong>memory management</strong> — allocating and tracking the use of main memory among running processes.</p>" },
          { q: "Differentiate between a single-user and a multi-user operating system.", a: "<p>A single-user operating system is designed to serve only one user at a time and allocates all system resources to that user's tasks, as seen in most personal computers. A multi-user operating system allows multiple users to access system resources simultaneously, typically through separate terminals or remote connections, and must manage resource sharing and security between users.</p>" },
          { q: "What is the kernel of an operating system?", a: "<p>The kernel is the core component of an operating system that remains loaded in main memory at all times while the computer is running. It manages the system's resources — CPU, memory, and devices — and controls communication between hardware and software.</p>" }
        ],
        long: [
          { q: "Explain the main functions of an operating system in detail.", a: "<p>An operating system performs several essential functions that allow a computer to run efficiently and allow users to interact with it:</p><p><strong>Process Management:</strong> The OS creates, schedules, and terminates processes, deciding which process gets access to the CPU and for how long, ensuring fair and efficient use of processing power.</p><p><strong>Memory Management:</strong> It allocates main memory to processes as needed, keeps track of which parts of memory are in use, and reclaims memory once a process finishes, often using techniques like virtual memory to simulate more RAM than is physically available.</p><p><strong>File Management:</strong> The OS organizes data into files and directories, controlling how they are created, stored, retrieved, and protected from unauthorized access.</p><p><strong>Device Management:</strong> It manages communication between the computer and peripheral devices such as printers, keyboards, and storage drives through device drivers.</p><p><strong>Security and Access Control:</strong> The OS protects the system and its data from unauthorized access through user accounts, passwords, and permission settings.</p>" },
          { q: "Compare batch operating systems, time-sharing operating systems, and real-time operating systems.", a: "<p><strong>Batch Operating System:</strong> Jobs are collected into groups (batches) and processed one after another without user interaction during execution. It is efficient for large, repetitive jobs like payroll processing but offers no immediate feedback to users.</p><p><strong>Time-Sharing Operating System:</strong> The CPU's time is divided into small slices and shared among multiple users or programs in rapid rotation, giving each user the impression of having exclusive access to the system. This improves interactivity and resource utilization compared to batch systems.</p><p><strong>Real-Time Operating System:</strong> Designed to process input and produce output within a strictly defined, often very short, time constraint. These are used in critical applications such as medical monitoring equipment or industrial control systems, where delayed response could cause serious problems.</p><p>The key difference lies in responsiveness and guarantees: batch systems prioritize throughput, time-sharing systems prioritize fair interactive access, and real-time systems prioritize guaranteed response time.</p>" }
        ]
      },
      
    
    
    ]
  }
};

/* ==========================================================================
   STATE
   ========================================================================== */
let state = {
  subject: "cs11",
  chapterId: null,
  activeTab: "mcqs",
  searchTerm: ""
};

/* ==========================================================================
   ELEMENT REFS
   ========================================================================== */
const el = {
  subjectSelect: document.getElementById("subjectSelect"),
  chapterTree: document.getElementById("chapterTree"),
  sidebar: document.getElementById("sidebar"),
  sidebarToggle: document.getElementById("sidebarToggle"),
  menuBtn: document.getElementById("menuBtn"),
  scrim: document.getElementById("scrim"),
  pathChapter: document.getElementById("pathChapter"),
  searchInput: document.getElementById("searchInput"),
  emptyState: document.getElementById("emptyState"),
  chapterView: document.getElementById("chapterView"),
  chapterIndex: document.getElementById("chapterIndex"),
  chapterTitle: document.getElementById("chapterTitle"),
  chapterStats: document.getElementById("chapterStats"),
  tabs: document.getElementById("tabs"),
  countMcqs: document.getElementById("countMcqs"),
  countShort: document.getElementById("countShort"),
  countLong: document.getElementById("countLong"),
  panelMcqs: document.getElementById("panel-mcqs"),
  panelShort: document.getElementById("panel-short"),
  panelLong: document.getElementById("panel-long"),
  noResults: document.getElementById("noResults")
};

/* ==========================================================================
   INIT
   ========================================================================== */
function init(){
  renderChapterTree();
  bindGlobalEvents();
}

function currentSubjectData(){
  return DB[state.subject];
}

function currentChapter(){
  const subj = currentSubjectData();
  if(!subj) return null;
  return subj.chapters.find(c => c.id === state.chapterId) || null;
}

/* ==========================================================================
   SIDEBAR / CHAPTER TREE
   ========================================================================== */
function renderChapterTree(){
  const subj = currentSubjectData();
  el.chapterTree.innerHTML = "";
  subj.chapters.forEach((ch, i) => {
    const btn = document.createElement("button");
    btn.className = "tree-item" + (ch.id === state.chapterId ? " active" : "");
    btn.setAttribute("type", "button");
    btn.innerHTML = `
      <span class="tree-index">ch_${String(i + 1).padStart(2, "0")}</span>
      <span class="tree-label">${escapeHtml(ch.title)}</span>
      <span class="tree-meta">${ch.mcqs.length + ch.short.length + ch.long.length}</span>
    `;
    btn.addEventListener("click", () => selectChapter(ch.id));
    el.chapterTree.appendChild(btn);
  });
}

function selectChapter(id){
  state.chapterId = id;
  state.activeTab = "mcqs";
  state.searchTerm = "";
  el.searchInput.value = "";
  renderChapterTree();
  renderChapterView();
  closeSidebarOnMobile();
}

/* ==========================================================================
   CHAPTER VIEW
   ========================================================================== */
function renderChapterView(){
  const ch = currentChapter();
  if(!ch){
    el.emptyState.hidden = false;
    el.chapterView.hidden = true;
    el.pathChapter.textContent = "select-a-chapter";
    return;
  }

  el.emptyState.hidden = true;
  el.chapterView.hidden = false;

  const subj = currentSubjectData();
  const idx = subj.chapters.findIndex(c => c.id === ch.id);

  el.pathChapter.textContent = slugify(ch.title);
  el.chapterIndex.textContent = `ch_${String(idx + 1).padStart(2, "0")}`;
  el.chapterTitle.textContent = ch.title;

  const total = ch.mcqs.length + ch.short.length + ch.long.length;
  el.chapterStats.innerHTML = `
    <span class="stat-pill">${total} total questions</span>
    <span class="stat-pill">${ch.mcqs.length} MCQs</span>
    <span class="stat-pill">${ch.short.length} short</span>
    <span class="stat-pill">${ch.long.length} long</span>
  `;

  el.countMcqs.textContent = ch.mcqs.length;
  el.countShort.textContent = ch.short.length;
  el.countLong.textContent = ch.long.length;

  setActiveTab(state.activeTab);
  renderPanels();
}

/* ==========================================================================
   TABS
   ========================================================================== */
function setActiveTab(tabName){
  state.activeTab = tabName;
  [...el.tabs.querySelectorAll(".tab")].forEach(t => {
    const isActive = t.dataset.tab === tabName;
    t.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  el.panelMcqs.hidden = tabName !== "mcqs";
  el.panelShort.hidden = tabName !== "short";
  el.panelLong.hidden = tabName !== "long";
}

el.tabs && el.tabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if(!btn) return;
  setActiveTab(btn.dataset.tab);
  renderPanels();
});

/* ==========================================================================
   PANELS — RENDERING QUESTIONS
   ========================================================================== */
function renderPanels(){
  const ch = currentChapter();
  if(!ch) return;
  const term = state.searchTerm.trim().toLowerCase();

  const mcqs = ch.mcqs.filter(item => !term || item.q.toLowerCase().includes(term));
  const shorts = ch.short.filter(item => !term || item.q.toLowerCase().includes(term) || stripTags(item.a).toLowerCase().includes(term));
  const longs = ch.long.filter(item => !term || item.q.toLowerCase().includes(term) || stripTags(item.a).toLowerCase().includes(term));

  el.panelMcqs.innerHTML = mcqs.map((item, i) => renderMcqCard(item, i, term)).join("") || "";
  el.panelShort.innerHTML = shorts.map((item, i) => renderTextCard(item, i, term, "short")).join("") || "";
  el.panelLong.innerHTML = longs.map((item, i) => renderTextCard(item, i, term, "long")).join("") || "";

  const activeList = state.activeTab === "mcqs" ? mcqs : state.activeTab === "short" ? shorts : longs;
  el.noResults.hidden = !(term && activeList.length === 0);

  bindPanelEvents();
}

function renderMcqCard(item, i, term){
  const options = item.options.map((opt, oi) => `
    <li class="option" data-correct="${oi === item.answer}">
      <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
      <span>${highlight(opt, term)}</span>
    </li>
  `).join("");

  return `
    <div class="q-card mcq-card">
      <div class="q-card-head">
        <span class="q-num">Q${i + 1}.</span>
        <p class="q-text">${highlight(item.q, term)}</p>
      </div>
      <ul class="options">${options}</ul>
      <div class="reveal-row">
        <button type="button" class="reveal-btn" data-action="reveal-mcq">Show answer</button>
      </div>
    </div>
  `;
}

function renderTextCard(item, i, term, type){
  return `
    <div class="q-card qtype-${type}">
      <div class="q-card-head">
        <span class="q-num">Q${i + 1}.</span>
        <p class="q-text">${highlight(item.q, term)}</p>
      </div>
      <button type="button" class="answer-toggle" data-action="toggle-answer">
        <span class="chevron">▸</span> Show answer
      </button>
      <div class="answer-body">${highlightHtml(item.a, term)}</div>
    </div>
  `;
}

function bindPanelEvents(){
  document.querySelectorAll('[data-action="reveal-mcq"]').forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".mcq-card");
      card.classList.add("mcq-revealed");
      btn.textContent = "Answer revealed";
      btn.disabled = true;
    });
  });

  document.querySelectorAll('[data-action="toggle-answer"]').forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".q-card");
      const body = card.querySelector(".answer-body");
      const isOpen = body.classList.toggle("open");
      btn.classList.toggle("open", isOpen);
      btn.innerHTML = `<span class="chevron">▸</span> ${isOpen ? "Hide answer" : "Show answer"}`;
    });
  });
}

/* ==========================================================================
   SEARCH
   ========================================================================== */
let searchDebounce;
el.searchInput.addEventListener("input", (e) => {
  clearTimeout(searchDebounce);
  const value = e.target.value;
  searchDebounce = setTimeout(() => {
    state.searchTerm = value;
    renderPanels();
  }, 120);
});

/* ==========================================================================
   MOBILE SIDEBAR
   ========================================================================== */
function openSidebar(){
  el.sidebar.classList.add("open");
  el.scrim.classList.add("show");
}
function closeSidebar(){
  el.sidebar.classList.remove("open");
  el.scrim.classList.remove("show");
}
function closeSidebarOnMobile(){
  if(window.innerWidth <= 900) closeSidebar();
}

function bindGlobalEvents(){
  el.menuBtn.addEventListener("click", openSidebar);
  el.sidebarToggle.addEventListener("click", closeSidebar);
  el.scrim.addEventListener("click", closeSidebar);

  el.subjectSelect.addEventListener("change", (e) => {
    state.subject = e.target.value;
    state.chapterId = null;
    renderChapterTree();
    renderChapterView();
  });
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function escapeHtml(str){
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}

function stripTags(html){
  const d = document.createElement("div");
  d.innerHTML = html;
  return d.textContent || "";
}

function slugify(str){
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function highlight(text, term){
  const safe = escapeHtml(text);
  if(!term) return safe;
  const re = new RegExp(`(${escapeRegExp(term)})`, "ig");
  return safe.replace(re, "<mark class=\"hit\">$1</mark>");
}

function highlightHtml(html, term){
  if(!term) return html;
  const re = new RegExp(`(${escapeRegExp(term)})`, "ig");
  // Only highlight within text, avoid breaking existing tags by operating on text nodes.
  const wrapper = document.createElement("div");
  wrapper.innerHTML = html;
  const walker = document.createTreeWalker(wrapper, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  let node;
  while((node = walker.nextNode())) nodes.push(node);
  nodes.forEach(n => {
    if(re.test(n.nodeValue)){
      const span = document.createElement("span");
      span.innerHTML = n.nodeValue.replace(re, "<mark class=\"hit\">$1</mark>");
      n.replaceWith(span);
    }
  });
  return wrapper.innerHTML;
}

function escapeRegExp(str){
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ==========================================================================
   GO
   ========================================================================== */
init();