export const codeExamples = {
    "Android":
        `@Override
        protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        myView = findViewById(android.R.id.content);
        mydbhelp = new MyDbHelper(this);
        // extract the incoming text from the Intent
        Intent intent = getIntent();
        String incomingText = intent.getStringExtra("activityLogs");
        Log.d(tag, "onCreate()  = " + incomingText);
        Button save = findViewById(R.id.button3);
        save.setOnClickListener(this::saveChanges);
        if (firstRun)
            loadPreferences();
        firstRun = false;
        mySpinner = findViewById(R.id.spinner);
        mySpinner.setOnItemSelectedListener(this);

        //The broadcast receiver and snackbar
        String[] permissions = {Manifest.permission.RECEIVE_SMS};
        ActivityCompat.requestPermissions(this, permissions, 1);
        Intent myIntent = getIntent();
        msg = myIntent.getStringExtra(MyReceiver.MSG);
        if(msg != null){
            onShowSnackBar(myView);
        }
        Log.d(tag, "Message form boss: "+ msg);
    }`,

    "Data_Cleaning_in_Python":
        `import pandas as pd
        import matplotlib.pyplot as plt
        import numpy as np
        from scipy import stats
        df = pd.read_csv("pumf_cchs.csv", low_memory=False)
        df.columns = df.columns.str.strip()
        df = df[['DHHGAGE', 'DHH_SEX', 'SMK_045', 'GEN_020', 'WTS_M']]
        df = df[df['GEN_020'].isin([1, 2, 3, 4, 5])]
        df['Stress_Level'] = np.where(df['GEN_020'] <= 2, 'Low Stress','High Stress')
        df['DHH_SEX'] = df['DHH_SEX'].map({1: 'Male', 2: 'Female'})
        age_mapping = {1: '12 to 17', 2: '18 to 34', 3: '35 to 49',
                        4: '50 to 64', 5: '65 and older'}
        df['DHHGAGE'] = df['DHHGAGE'].map(age_mapping)
        df = df[df['SMK_045'] < 81]
        df = df.dropna()
        `,

    "Laravel":
        `
        class BookController extends Controller
        {
        function create(){
                return Inertia::render('Create');
            }

            function store(Request $request){
                $validated = $request->validate([
                    "title" => ["required","min:1", "max:20"],
                    "author" => ["required","min:1", "max:40"],
                    "price" => ["required","min:0", "max:1000"]

                ]);
                $book = Book::create([
                    'title' => $validated['title'],
                    'author' => $validated['author'],
                    'price' => $validated['price']

                ]);
                return redirect('/create')->with('success', 'Book created successfully');
            }

            function ascending(){
                $books = Book::orderBy('price', 'asc')->get();
                return Inertia::render('Ascending', ['books'=>$books]);
            }`
};

export const floatingCards = {
    "Android": {
        bgColor: "bg-emerald-500/20",
        iconColor: "text-blue-400",
        textColor: "text-white-200",
        contentColor: "text-white-300",
        icon: "📲",
        title: "Android onCreate method",
        content: "This creates the application on the screen before being rendered to the user",
    },
    "Data_Cleaning_in_Python": {
        bgColor: "bg-blue-500/20",
        iconColor: "text-purple-400",
        textColor: "text-white-200",
        contentColor: "text-white-300",
        icon: "🧽",
        title: "Pythin data cleaing",
        content: "This code reads the given csv file, cleanses and arranges it properly before being displayed on a graph",
    },
    "Laravel": {
        bgColor: "bg-red-500/20",
        iconColor: "text-red-400",
        textColor: "text-white-200",
        contentColor: "text-white-300",
        icon: "🎮",
        title: "Laravel controller",
        content: "This code handles the logic behind a specific feature in laravel. Such as data validation and creating a SQL schema for it",
    }
};