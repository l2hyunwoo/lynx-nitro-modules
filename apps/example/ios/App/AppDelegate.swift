import Lynx
import LynxNitro
import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
  func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
    let config = LynxConfig(provider: BundleProvider())
    LynxGeneratedLibraryRegistry().setup(config)
    LynxEnv.sharedInstance().prepareConfig(config)
    return true
  }

  func application(_ application: UIApplication, configurationForConnecting session: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
    let configuration = UISceneConfiguration(name: nil, sessionRole: session.role)
    configuration.delegateClass = SceneDelegate.self
    return configuration
  }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
    window = UIWindow(windowScene: scene as! UIWindowScene)
    window!.rootViewController = LynxViewController()
    window!.makeKeyAndVisible()
  }
}

final class LynxViewController: UIViewController {
  private(set) var lynxView: LynxView!

  override func viewDidLoad() {
    super.viewDidLoad()
    view.backgroundColor = .white

    // Nitro installs on a background runtime, so the app creates it and gives it to the view.
    let runtime = LynxBackgroundRuntime(options: LynxBackgroundRuntimeOptions())
    LynxNitro.install(on: runtime)
    lynxView = LynxView { $0.lynxBackgroundRuntime = runtime }
    lynxView.preferredLayoutWidth = view.bounds.width
    lynxView.preferredLayoutHeight = view.bounds.height
    lynxView.layoutWidthMode = .exact
    lynxView.layoutHeightMode = .exact
    lynxView.frame = view.bounds
    view.addSubview(lynxView)
    // The launch argument "-bundle views.lynx.bundle" opens the native views.
    lynxView.loadTemplate(fromURL: UserDefaults.standard.string(forKey: "bundle") ?? "main.lynx.bundle", initData: nil)
  }
}

final class BundleProvider: NSObject, LynxTemplateProvider {
  func loadTemplate(withUrl url: String!, onComplete callback: LynxTemplateLoadBlock!) {
    do {
      callback(try Data(contentsOf: Bundle.main.bundleURL.appendingPathComponent(url)), nil)
    } catch {
      callback(nil, error)
    }
  }
}
