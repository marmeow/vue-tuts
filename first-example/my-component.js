import { ref } from "vue";

export default {
    setup() {
        const count = ref(0);
        return { count };
    },
    template: "<div>Count is: {{ count }} <button @click=\"count++\">Click me</button></div>"
};


