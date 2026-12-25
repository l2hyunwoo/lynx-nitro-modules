# Prints each test case result (and failure messages) from an .xcresult bundle.
import json, subprocess, sys
data = json.loads(subprocess.check_output(['xcrun', 'xcresulttool', 'get', 'test-results', 'tests', '--path', sys.argv[1]]))
def walk(node):
    if node.get('nodeType') == 'Test Case':
        print(node.get('result'), node.get('name'))
        for child in node.get('children', []):
            if child.get('nodeType') == 'Failure Message':
                print('   ', child.get('name', '')[:200])
    for child in node.get('children', []):
        walk(child)
for node in data['testNodes']:
    walk(node)
