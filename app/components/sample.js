import Component from "@glimmer/component";
import {tracked} from "@glimmer/tracking";

export default class SampleComponent extends Component {
  @tracked count = 0;

  increment = (amount) => this.count += amount;
}
